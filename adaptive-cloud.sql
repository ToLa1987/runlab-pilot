-- Apply after schema.sql; new tables only. No client-side role trust.
create table public.fitness_adaptive_sessions(user_id uuid references public.runlab_members on delete cascade, session_id uuid not null, day date not null, extra boolean not null, done integer not null, total integer not null check(total between 1 and 120), seconds integer not null check(seconds between 0 and 86400), check(done between 0 and total), primary key(user_id,session_id));
create table public.fitness_adaptive_tests(user_id uuid references public.runlab_members on delete cascade, result_id uuid not null, day date not null, test_id text not null check(length(test_id)<=60), variant text not null check(length(variant)<=60), protocol integer not null check(protocol=1), value numeric not null check(value between 0 and 1000), primary key(user_id,result_id));
create function public.fitness_can_read(target uuid) returns boolean language sql stable security definer set search_path='' as $$ select public.runlab_active() and (target=auth.uid() or (public.runlab_trainer() and exists(select 1 from public.runlab_assignments a join public.runlab_assignments b on a.team_id=b.team_id where a.user_id=auth.uid() and b.user_id=target))) $$;
revoke all on function public.fitness_can_read(uuid) from public;
grant execute on function public.fitness_can_read(uuid) to authenticated;
alter table public.fitness_adaptive_sessions enable row level security;
revoke all on public.fitness_adaptive_sessions from anon,authenticated;
grant select,insert on public.fitness_adaptive_sessions to authenticated;
create policy read_own_or_team on public.fitness_adaptive_sessions for select to authenticated using(public.fitness_can_read(user_id));
create policy insert_own on public.fitness_adaptive_sessions for insert to authenticated with check(user_id=auth.uid() and public.runlab_active() and not public.runlab_trainer());
alter table public.fitness_adaptive_tests enable row level security;
revoke all on public.fitness_adaptive_tests from anon,authenticated;
grant select,insert on public.fitness_adaptive_tests to authenticated;
create policy read_own_or_team on public.fitness_adaptive_tests for select to authenticated using(public.fitness_can_read(user_id));
create policy insert_own on public.fitness_adaptive_tests for insert to authenticated with check(user_id=auth.uid() and public.runlab_active() and not public.runlab_trainer());
