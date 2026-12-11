-- Run this in your Supabase SQL Editor (same project as LessonDraft — supabase.com > jqeypwrmsgjsmggdgvgd > SQL Editor)
-- Cross-subject time-on-page tracking ("what do I actually use/spend time on", Jacob
-- 2026-12-10). Additive only — does not touch any existing table. One row per
-- (user_email, subject_id, date); minutes accumulate via upsert from the client-side
-- useSubjectTimeTracking hook, independent of whatever quiz/SRS backend that subject
-- already has (works for Veritas/Devotions too, which have no server-side tracking at all).

create table if not exists mt_subject_usage (
  id uuid default gen_random_uuid() primary key,
  user_email text not null,
  subject_id text not null,
  usage_date date not null,
  minutes numeric not null default 0,
  visits int not null default 0,
  updated_at timestamptz not null default now(),
  unique (user_email, subject_id, usage_date)
);

create index if not exists idx_mt_subject_usage_user_date on mt_subject_usage(user_email, usage_date desc);
create index if not exists idx_mt_subject_usage_user_subject on mt_subject_usage(user_email, subject_id);

alter table mt_subject_usage enable row level security;
