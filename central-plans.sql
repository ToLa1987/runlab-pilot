begin;
create table public.runlab_development_assignments (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references public.runlab_members on delete cascade,
 plan text not null check(plan in ('foundation','stability','mobility','legs','core','speed','prevention','athletic','season','offseason')),
 start_day date not null, created_at timestamptz not null default now(), unique(user_id,start_day));
alter table public.runlab_development_assignments enable row level security;
revoke all on public.runlab_development_assignments from anon,authenticated;
grant select,insert,delete on public.runlab_development_assignments to authenticated;
create policy development_read on public.runlab_development_assignments for select to authenticated using (public.runlab_active() and (user_id=auth.uid() or public.runlab_trainer()));
create policy development_insert on public.runlab_development_assignments for insert to authenticated with check (public.runlab_trainer() and exists(select 1 from public.runlab_members m where m.user_id=runlab_development_assignments.user_id and m.active and m.role='player'));
create policy development_delete on public.runlab_development_assignments for delete to authenticated using (public.runlab_trainer());
commit;
