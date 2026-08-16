-- 言語化ドリル（ツール本体）の受講生進捗
-- CAMPプラットフォームとは独立。Supabase SQL Editor に貼って実行

create table if not exists public.tool_drill_settings (
  id int primary key default 1,
  instructor_pin text not null default 'camp2026'
);

insert into public.tool_drill_settings (id, instructor_pin)
values (1, 'camp2026')
on conflict (id) do nothing;

create table if not exists public.tool_drill_learners (
  id uuid primary key default gen_random_uuid(),
  display_name text not null,
  device_id text not null,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  unique (display_name, device_id)
);

create table if not exists public.tool_drill_reviews (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid references public.tool_drill_learners(id) on delete cascade not null,
  question_id int not null,
  theme text not null default '',
  grade int not null,
  interval_days int,
  reviewed_at timestamptz not null default now()
);

create index if not exists tool_drill_reviews_learner_idx
  on public.tool_drill_reviews (learner_id, reviewed_at desc);

create table if not exists public.tool_drill_snapshots (
  learner_id uuid references public.tool_drill_learners(id) on delete cascade primary key,
  total int not null default 0,
  started int not null default 0,
  mastered int not null default 0,
  due_count int not null default 0,
  weak int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.tool_drill_sessions (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid references public.tool_drill_learners(id) on delete cascade not null,
  kind text not null,
  planned int,
  answered int,
  good int,
  mid int,
  bad int,
  created_at timestamptz not null default now()
);

alter table public.tool_drill_settings enable row level security;
alter table public.tool_drill_learners enable row level security;
alter table public.tool_drill_reviews enable row level security;
alter table public.tool_drill_snapshots enable row level security;
alter table public.tool_drill_sessions enable row level security;

create or replace function public.tool_drill_ingest(
  p_name text,
  p_device_id text,
  p_action text,
  p_question_id int default null,
  p_theme text default '',
  p_grade int default null,
  p_interval_days int default null,
  p_kind text default null,
  p_planned int default null,
  p_answered int default null,
  p_good int default null,
  p_mid int default null,
  p_bad int default null,
  p_total int default null,
  p_started int default null,
  p_mastered int default null,
  p_due int default null,
  p_weak int default null
)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  lid uuid;
  uname text;
begin
  uname := left(trim(p_name), 20);
  if uname = '' or length(trim(p_device_id)) < 8 then
    return json_build_object('ok', false, 'error', 'invalid_identity');
  end if;

  insert into public.tool_drill_learners (display_name, device_id)
  values (uname, trim(p_device_id))
  on conflict (display_name, device_id) do update set last_seen_at = now()
  returning id into lid;

  if lid is null then
    select id into lid
    from public.tool_drill_learners
    where display_name = uname and device_id = trim(p_device_id);
  end if;

  update public.tool_drill_learners set last_seen_at = now() where id = lid;

  if p_action = 'hello' then
    return json_build_object('ok', true, 'name', uname);
  end if;

  if p_action = 'review' then
    if p_question_id is null or p_grade is null or p_grade < 1 or p_grade > 3 then
      return json_build_object('ok', false, 'error', 'invalid_review');
    end if;
    insert into public.tool_drill_reviews (learner_id, question_id, theme, grade, interval_days)
    values (lid, p_question_id, left(coalesce(p_theme, ''), 200), p_grade, p_interval_days);
  elsif p_action = 'session' then
    insert into public.tool_drill_sessions (learner_id, kind, planned, answered, good, mid, bad)
    values (lid, coalesce(p_kind, 'start'), p_planned, p_answered, p_good, p_mid, p_bad);
  else
    return json_build_object('ok', false, 'error', 'invalid_action');
  end if;

  insert into public.tool_drill_snapshots (
    learner_id, total, started, mastered, due_count, weak, updated_at
  ) values (
    lid,
    coalesce(p_total, 0), coalesce(p_started, 0), coalesce(p_mastered, 0),
    coalesce(p_due, 0), coalesce(p_weak, 0), now()
  )
  on conflict (learner_id) do update set
    total = coalesce(excluded.total, public.tool_drill_snapshots.total),
    started = coalesce(excluded.started, public.tool_drill_snapshots.started),
    mastered = coalesce(excluded.mastered, public.tool_drill_snapshots.mastered),
    due_count = coalesce(excluded.due_count, public.tool_drill_snapshots.due_count),
    weak = coalesce(excluded.weak, public.tool_drill_snapshots.weak),
    updated_at = now();

  return json_build_object('ok', true, 'name', uname);
end;
$$;

create or replace function public.tool_drill_overview(p_pin text)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  ok boolean;
begin
  select instructor_pin = p_pin into ok from public.tool_drill_settings where id = 1;
  if ok is not true then
    return json_build_object('ok', false, 'error', 'invalid_pin');
  end if;

  return json_build_object(
    'ok', true,
    'learners', coalesce((
      select json_agg(row_to_json(x) order by x.last_seen_at desc)
      from (
        select
          l.id,
          l.display_name,
          l.last_seen_at,
          coalesce(s.total, 0) as total,
          coalesce(s.started, 0) as started,
          coalesce(s.mastered, 0) as mastered,
          coalesce(s.weak, 0) as weak,
          (
            select count(*) from public.tool_drill_reviews r
            where r.learner_id = l.id
              and r.reviewed_at >= date_trunc('day', now() at time zone 'Asia/Tokyo') at time zone 'Asia/Tokyo'
          ) as today_count
        from public.tool_drill_learners l
        left join public.tool_drill_snapshots s on s.learner_id = l.id
      ) x
    ), '[]'::json)
  );
end;
$$;

create or replace function public.tool_drill_detail(p_pin text, p_learner_id uuid)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  ok boolean;
begin
  select instructor_pin = p_pin into ok from public.tool_drill_settings where id = 1;
  if ok is not true then
    return json_build_object('ok', false, 'error', 'invalid_pin');
  end if;

  return json_build_object(
    'ok', true,
    'sessions', coalesce((
      select json_agg(row_to_json(s) order by s.created_at desc)
      from (
        select id, kind, planned, answered, good, mid, bad, created_at
        from public.tool_drill_sessions
        where learner_id = p_learner_id
        order by created_at desc
        limit 20
      ) s
    ), '[]'::json),
    'reviews', coalesce((
      select json_agg(row_to_json(r) order by r.reviewed_at desc)
      from (
        select id, question_id, theme, grade, interval_days, reviewed_at
        from public.tool_drill_reviews
        where learner_id = p_learner_id
        order by reviewed_at desc
        limit 50
      ) r
    ), '[]'::json)
  );
end;
$$;

revoke all on function public.tool_drill_ingest(text, text, text, int, text, int, int, text, int, int, int, int, int, int, int, int, int, int) from public;
revoke all on function public.tool_drill_overview(text) from public;
revoke all on function public.tool_drill_detail(text, uuid) from public;

grant execute on function public.tool_drill_ingest(text, text, text, int, text, int, int, text, int, int, int, int, int, int, int, int, int, int) to anon, authenticated;
grant execute on function public.tool_drill_overview(text) to anon, authenticated;
grant execute on function public.tool_drill_detail(text, uuid) to anon, authenticated;
