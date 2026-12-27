CREATE OR REPLACE FUNCTION public.event_registration_info(p_slug text, p_test boolean DEFAULT false)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare e public.recruitment_events; is_admin boolean;
begin
 select exists(select 1 from public.admin_users where user_id=auth.uid()) into is_admin;
 select * into e from public.recruitment_events where slug=p_slug;
 if not found then return jsonb_build_object('open',false); end if;
 if p_test then
   if not is_admin or not e.is_test then return jsonb_build_object('open',false); end if;
   return jsonb_build_object('open',true,'notice','가상 데이터만 입력하는 관리자 테스트입니다. 실제 개인정보를 입력하지 마세요.','version','synthetic-test-v1','marketingNotice','가상 데이터 테스트용 선택 동의입니다.');
 end if;
 if e.slug not in ('halloween-2026','yearend-2026') or e.is_test or not e.registration_enabled or not e.applications_open or e.status <> 'published'
 or e.is_archived or e.opens_at is null or clock_timestamp()<e.opens_at or (e.closes_at is not null and clock_timestamp()>=e.closes_at)
 or nullif(btrim(e.privacy_notice),'') is null or nullif(btrim(e.privacy_notice_version),'') is null then
 return jsonb_build_object('open',false); end if;
 return jsonb_build_object('open',true,'notice',e.privacy_notice,'version',e.privacy_notice_version,'marketingNotice',e.marketing_notice);
end $function$;

CREATE OR REPLACE FUNCTION public.submit_event_registration_with_profile(p_slug text, p_submission uuid, p_name text, p_contact text, p_history text, p_detail text, p_consent boolean, p_version text, p_test boolean, p_marketing boolean, p_utm_source text, p_utm_medium text, p_utm_campaign text, p_birth_year integer, p_nationality text, p_gender text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare e public.recruitment_events;old_response public.event_registration_responses;had_response boolean;result text;n text:=nullif(btrim(p_nationality),'');
begin
 if p_test is null then return 'invalid';end if;
 if length(n)>100 or (not p_test and p_slug='halloween-2026' and n is null) then return 'nationality';end if;
 if (p_gender is not null and p_gender not in ('male','female','other')) or (not p_test and p_slug='halloween-2026' and p_gender is null) then return 'gender';end if;
 select * into e from public.recruitment_events where slug=p_slug for update;
 if not found then return 'closed';end if;
 if e.is_archived or (not p_test and e.slug not in ('halloween-2026','yearend-2026'))then return 'closed';end if;
 select * into old_response from public.event_registration_responses where event_id=e.id and submission_id=p_submission;
 had_response:=found;
 if had_response and (old_response.nationality is distinct from n or old_response.gender is distinct from p_gender) then return 'invalid';end if;
 -- Existing RPC enforces admin test access, notice version, capacity, duplicate,
 -- time/rate limits, birth-year eligibility and consent before accepting a save.
 result:=public.submit_event_registration_with_birth_year(p_slug,p_submission,p_name,p_contact,p_history,p_detail,p_consent,p_version,p_test,p_marketing,p_utm_source,p_utm_medium,p_utm_campaign,p_birth_year);
 if result<>'saved'then return result;end if;
 if not had_response then
  update public.event_registration_responses set nationality=n,gender=p_gender where event_id=e.id and submission_id=p_submission;
 end if;
 return 'saved';
end $function$;

CREATE OR REPLACE FUNCTION public.submit_event_registration_with_birth_year(p_slug text, p_submission uuid, p_name text, p_contact text, p_history text, p_detail text, p_consent boolean, p_version text, p_test boolean, p_marketing boolean, p_utm_source text, p_utm_medium text, p_utm_campaign text, p_birth_year integer)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare e public.recruitment_events;old_response public.event_registration_responses;had_response boolean;result text;
begin
 if p_test is null then return 'invalid';end if;
 if not p_test and p_slug='halloween-2026' and (p_birth_year is null or p_birth_year<1990 or p_birth_year>2007)then return 'birth_year';end if;
 if p_birth_year is not null and (p_birth_year<1900 or p_birth_year>extract(year from clock_timestamp() at time zone 'Asia/Seoul'))then return 'birth_year';end if;
 select * into e from public.recruitment_events where slug=p_slug for update;
 if not found then return 'closed';end if;
 if e.is_archived or (not p_test and e.slug not in ('halloween-2026','yearend-2026'))then return 'closed';end if;
 select * into old_response from public.event_registration_responses where event_id=e.id and submission_id=p_submission;
 had_response:=found;
 if had_response and old_response.birth_year is distinct from p_birth_year then return 'invalid';end if;
 result:=public.submit_event_registration_attributed(p_slug,p_submission,p_name,p_contact,p_history,p_detail,p_consent,p_version,p_test,p_marketing,p_utm_source,p_utm_medium,p_utm_campaign);
 if result<>'saved'then return result;end if;
 if not had_response then
  update public.event_registration_responses set birth_year=p_birth_year where event_id=e.id and submission_id=p_submission;
 end if;
 return 'saved';
end $function$;

insert into public.recruitment_events (
  slug, title, status, applications_open, registration_enabled, opens_at, closes_at, privacy_notice_version, privacy_notice
) values (
  'yearend-2026', '2026 말모임 송년회', 'published', true, true,
  '2026-12-28 00:00:00+09', '2026-12-31 00:00:00+09', 'yearend-2026-v1',
  '운영 주체: 말모임. 문의: cometomalmoim@gmail.com
수집 항목: 이름, 전화번호, 말모임 참가 이력, 참가한 기수·활동명(선택), 유입 정보 및 동의 기록.
이용 목적: 신청 확인 및 행사 운영·참가 안내. 보유 기간: 행사 종료 후 폐기.
동의를 거부할 수 있으며, 동의하지 않으면 신청할 수 없습니다.'
) on conflict (slug) do nothing;
