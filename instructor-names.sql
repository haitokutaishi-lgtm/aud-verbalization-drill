-- 受講生名簿。講師が名前を登録し、受講生はタップするだけ。
-- Supabase SQL Editor に貼って Run

create table if not exists public.tool_drill_roster (
  id uuid primary key default gen_random_uuid(),
  display_name text not null unique,
  token text not null unique,
  created_at timestamptz not null default now()
);

alter table public.tool_drill_roster enable row level security;

create or replace function public.tool_drill_new_token()
returns text
language plpgsql
as $$
declare
  chars text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  code text;
  i int;
begin
  loop
    code := '';
    for i in 1..6 loop
      code := code || substr(chars, 1 + floor(random() * length(chars))::int, 1);
    end loop;
    exit when not exists (select 1 from public.tool_drill_roster where token = code);
  end loop;
  return code;
end;
$$;

create or replace function public.tool_drill_add_student(p_pin text, p_name text)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  ok boolean;
  uname text;
  tok text;
begin
  select instructor_pin = p_pin into ok from public.tool_drill_settings where id = 1;
  if ok is not true then
    return json_build_object('ok', false, 'error', 'invalid_pin');
  end if;
  uname := left(trim(p_name), 20);
  if uname = '' then
    return json_build_object('ok', false, 'error', 'empty_name');
  end if;
  tok := public.tool_drill_new_token();
  insert into public.tool_drill_roster (display_name, token)
  values (uname, tok)
  on conflict (display_name) do update set display_name = excluded.display_name
  returning token into tok;
  return json_build_object('ok', true, 'name', uname, 'token', tok);
end;
$$;

create or replace function public.tool_drill_roster_public()
returns json
language sql
security definer
set search_path = public
as $$
  select json_build_object(
    'ok', true,
    'students', coalesce((
      select json_agg(json_build_object('name', display_name, 'token', token) order by display_name)
      from public.tool_drill_roster
    ), '[]'::json)
  );
$$;

revoke all on function public.tool_drill_add_student(text, text) from public;
revoke all on function public.tool_drill_roster_public() from public;
grant execute on function public.tool_drill_add_student(text, text) to anon, authenticated;
grant execute on function public.tool_drill_roster_public() to anon, authenticated;
