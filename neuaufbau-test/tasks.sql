-- Apply after schema.sql (also for existing V0.9 installations).
create table public.runlab_tasks (
 id uuid primary key default gen_random_uuid(), title text not null check(length(title) between 1 and 100),
 user_id uuid not null references public.runlab_members on delete cascade,
 start_day date not null, end_day date not null check(end_day>=start_day),
 workout text not null check(workout in ('free','base','recovery','tempo','fartlek','interval','football','distance')),
 minutes integer not null check(minutes between 1 and 120),
 batch uuid not null, unique(batch,user_id));
alter table public.runlab_tasks enable row level security;
revoke all on public.runlab_tasks from anon,authenticated;
grant select,insert,delete on public.runlab_tasks to authenticated;
create policy task_read on public.runlab_tasks for select to authenticated using (public.runlab_active() and (user_id=auth.uid() or public.runlab_trainer()));
create policy task_insert on public.runlab_tasks for insert to authenticated with check(public.runlab_trainer());
create policy task_delete on public.runlab_tasks for delete to authenticated using(public.runlab_trainer());
