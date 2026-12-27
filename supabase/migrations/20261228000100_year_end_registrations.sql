create table public.year_end_2026_registrations (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 80),
  phone text not null unique check (phone ~ '^01[016789][0-9]{7,8}$'),
  created_at timestamptz not null default now()
);

alter table public.year_end_2026_registrations enable row level security;
revoke all on public.year_end_2026_registrations from public, anon, authenticated;
grant select on public.year_end_2026_registrations to authenticated;
create policy year_end_admin_read on public.year_end_2026_registrations
  for select to authenticated using (
    exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

create function public.register_year_end_2026(p_name text, p_phone text)
returns text
language plpgsql security definer set search_path = ''
as $$
begin
  if now() >= timestamptz '2026-12-31 19:30:00+09' then
    return 'closed';
  end if;
  if p_name is null or char_length(btrim(p_name)) not between 1 and 80
     or p_name ~ '[[:cntrl:]]' or p_phone is null or p_phone !~ '^01[016789][0-9]{7,8}$' then
    return 'invalid';
  end if;
  insert into public.year_end_2026_registrations (name, phone)
  values (btrim(p_name), p_phone) on conflict (phone) do nothing;
  return 'accepted';
end;
$$;
revoke all on function public.register_year_end_2026(text, text) from public, anon, authenticated;
grant execute on function public.register_year_end_2026(text, text) to anon;
