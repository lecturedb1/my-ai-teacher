begin;

create table public.shared_contents (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id),
  uploader_name text not null,
  subject_id text not null,
  topic_title text not null,
  description text not null default '',
  steps jsonb not null check (jsonb_typeof(steps) = 'array'),
  created_at timestamptz not null default now()
);

alter table public.shared_contents enable row level security;

revoke all on table public.shared_contents from public, anon, authenticated;
grant select on table public.shared_contents to anon, authenticated;
grant insert, delete on table public.shared_contents to authenticated;

create policy "Anyone can read shared contents"
  on public.shared_contents
  for select to anon, authenticated
  using (true);

create policy "Users can share their own contents"
  on public.shared_contents
  for insert to authenticated
  with check (owner_id = (select auth.uid()));

create policy "Users can delete their own shared contents"
  on public.shared_contents
  for delete to authenticated
  using (owner_id = (select auth.uid()));

commit;