-- Apply after schema.sql. Separate from legacy running tasks.
create table public.runlab_program_tasks (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references public.runlab_members on delete cascade,
 program text not null check(program in ('CIR-001')), start_day date not null, end_day date not null check(end_day>=start_day),
 batch uuid not null, unique(batch,user_id));
create table public.runlab_program_results (
 task_id uuid primary key references public.runlab_program_tasks on delete cascade,
 user_id uuid not null default auth.uid() references public.runlab_members on delete cascade, started timestamptz not null, seconds integer not null check(seconds between 0 and 86400),
 unique(user_id,started));
alter table public.runlab_program_tasks enable row level security;
alter table public.runlab_program_results enable row level security;
revoke all on public.runlab_program_tasks,public.runlab_program_results from anon,authenticated;
grant select,insert,delete on public.runlab_program_tasks to authenticated;
grant select,insert on public.runlab_program_results to authenticated;
create policy pt_read on public.runlab_program_tasks for select to authenticated using(public.runlab_active() and (user_id=auth.uid() or public.runlab_trainer()));
create policy pt_insert on public.runlab_program_tasks for insert to authenticated with check(public.runlab_trainer() and exists(select 1 from public.runlab_members m where m.user_id=runlab_program_tasks.user_id and m.active and m.role='player'));
create policy pt_delete on public.runlab_program_tasks for delete to authenticated using(public.runlab_trainer());
create policy pr_read on public.runlab_program_results for select to authenticated using(exists(select 1 from public.runlab_program_tasks t where t.id=task_id));
create policy pr_insert on public.runlab_program_results for insert to authenticated with check(public.runlab_active() and not public.runlab_trainer() and user_id=auth.uid() and exists(select 1 from public.runlab_program_tasks t where t.id=task_id and t.user_id=auth.uid() and (started at time zone 'Europe/Berlin')::date between t.start_day and t.end_day));
