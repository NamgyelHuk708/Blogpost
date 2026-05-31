-- ============================================================
-- Namgyel's Blog — Supabase Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- 0. MODULES
create table if not exists public.modules (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text,
  created_at  timestamptz default now()
);

alter table public.modules enable row level security;
create policy "modules_select" on public.modules for select using (true);
create policy "modules_insert" on public.modules for insert with check (auth.role() = 'authenticated');
create policy "modules_delete" on public.modules for delete using (auth.role() = 'authenticated');

-- 1. POSTS
create table if not exists public.posts (
  id            uuid primary key default gen_random_uuid(),
  author_id     uuid references auth.users(id) on delete set null,
  title         text not null,
  excerpt       text,
  body          jsonb default '[]'::jsonb,
  module_id     uuid references public.modules(id) on delete set null,
  tag           text,
  tag_color     text default 'primary',
  read_time     text,
  likes_count   int  default 0,
  comments_count int default 0,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

-- 2. COMMENTS
create table if not exists public.comments (
  id          uuid primary key default gen_random_uuid(),
  post_id     uuid references public.posts(id) on delete cascade not null,
  author_id   uuid references auth.users(id) on delete set null,
  author_name text,
  text        text not null,
  parent_id   uuid references public.comments(id) on delete cascade,
  created_at  timestamptz default now()
);

-- 3. LIKES  (one per user per post)
create table if not exists public.likes (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid references public.posts(id) on delete cascade not null,
  user_id    uuid references auth.users(id) on delete cascade not null,
  created_at timestamptz default now(),
  unique (post_id, user_id)
);

-- ============================================================
-- Row-Level Security
-- ============================================================

alter table public.posts    enable row level security;
alter table public.comments enable row level security;
alter table public.likes    enable row level security;

-- POSTS: anyone can read; only the author can insert/update/delete
create policy "posts_select"  on public.posts for select using (true);
create policy "posts_insert"  on public.posts for insert with check (auth.uid() = author_id);
create policy "posts_update"  on public.posts for update using (auth.uid() = author_id);
create policy "posts_delete"  on public.posts for delete using (auth.uid() = author_id);

-- COMMENTS: anyone can read; logged-in users can insert their own
create policy "comments_select" on public.comments for select using (true);
create policy "comments_insert" on public.comments for insert
  with check (auth.uid() = author_id);
create policy "comments_delete" on public.comments for delete
  using (auth.uid() = author_id);

-- LIKES: anyone can read; logged-in users can manage their own
create policy "likes_select" on public.likes for select using (true);
create policy "likes_insert" on public.likes for insert
  with check (auth.uid() = user_id);
create policy "likes_delete" on public.likes for delete
  using (auth.uid() = user_id);

-- ============================================================
-- Auto-update likes_count and comments_count via triggers
-- ============================================================

create or replace function sync_likes_count()
returns trigger language plpgsql as $$
begin
  update public.posts
  set likes_count = (select count(*) from public.likes where post_id = coalesce(NEW.post_id, OLD.post_id))
  where id = coalesce(NEW.post_id, OLD.post_id);
  return null;
end;
$$;

create or replace trigger on_like_change
after insert or delete on public.likes
for each row execute function sync_likes_count();

create or replace function sync_comments_count()
returns trigger language plpgsql as $$
begin
  update public.posts
  set comments_count = (select count(*) from public.comments where post_id = coalesce(NEW.post_id, OLD.post_id) and parent_id is null)
  where id = coalesce(NEW.post_id, OLD.post_id);
  return null;
end;
$$;

create or replace trigger on_comment_change
after insert or delete on public.comments
for each row execute function sync_comments_count();

-- ============================================================
-- Sample seed data (optional — delete if not needed)
-- ============================================================

-- insert into public.posts (title, excerpt, tag, tag_color, read_time, body)
-- values (
--   'Building a Key-Value Store in C from Scratch',
--   'Exploring B-Trees, write-ahead logging, and concurrency control.',
--   '#databases', 'primary', '8 min read',
--   '[{"type":"p","text":"When building a key-value store from scratch..."}]'
-- );
