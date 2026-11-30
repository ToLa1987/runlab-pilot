-- Apply after schema.sql and adaptive-cloud.sql. Review legacy tables separately.
begin;
create function public.fitness_team_access(t uuid) returns boolean language sql stable security definer set search_path='' as $$ select public.runlab_active() and exists(select 1 from public.runlab_assignments a where a.user_id=auth.uid() and a.team_id=t) $$;
revoke all on function public.fitness_team_access(uuid) from public;
grant execute on function public.fitness_team_access(uuid) to authenticated;
create or replace function public.fitness_can_read(target uuid) returns boolean language sql stable security definer set search_path='' as $$ select public.runlab_active() and (target=auth.uid() or (public.runlab_trainer() and exists(select 1 from public.runlab_assignments a join public.runlab_assignments b on a.team_id=b.team_id join public.runlab_members m on m.user_id=b.user_id where a.user_id=auth.uid() and b.user_id=target and m.active))) $$;
drop policy member_read on public.runlab_members;
create policy member_read on public.runlab_members for select to authenticated using(public.fitness_can_read(user_id));
drop policy assignment_read on public.runlab_assignments;
create policy assignment_read on public.runlab_assignments for select to authenticated using(public.fitness_team_access(team_id) and public.fitness_can_read(user_id));
drop policy team_read on public.runlab_teams;
create policy team_read on public.runlab_teams for select to authenticated using(public.fitness_team_access(id));
drop policy run_read on public.runlab_runs;
create policy run_read on public.runlab_runs for select to authenticated using(public.fitness_can_read(user_id));
commit;
