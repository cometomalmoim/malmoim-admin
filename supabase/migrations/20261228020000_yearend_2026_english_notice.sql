update public.recruitment_events
set privacy_notice = privacy_notice || E'\n\n' ||
'Organizer: MALMOIM. Contact: cometomalmoim@gmail.com.
Information collected: name, phone number, past MALMOIM participation, optional season or activity, referral information, and consent records.
Purpose: reviewing applications, organizing the event, and contacting participants. Retention: deleted after the event.
You may decline consent. Consent is required to submit an application.',
privacy_notice_version = 'yearend-2026-v2'
where slug = 'yearend-2026' and privacy_notice_version = 'yearend-2026-v1';
