-- Study time per calendar month for the Progress page, summed from study_days in the database.
-- Every month in the range is returned, zero for months without study, oldest first.
-- Runs as the caller (security invoker), so RLS limits it to the signed-in learner's own rows.
-- Run once in Supabase Dashboard -> SQL Editor.

create or replace function public.get_monthly_study(today date, month_count integer default 12)
returns jsonb
language sql stable security invoker set search_path = public as $$
  with bounds as (
    select least(greatest(month_count, 1), 36) as n, date_trunc('month', today)::date as this_month
  ),
  series as (
    select (b.this_month - make_interval(months => g))::date as month
    from bounds b, generate_series(0, b.n - 1) as g
  ),
  totals as (
    select date_trunc('month', d.day)::date as month, sum(d.seconds)::bigint as seconds, count(*)::integer as days
    from public.study_days d, bounds b
    where d.user_id = auth.uid()
      and d.day >= (b.this_month - make_interval(months => b.n - 1))::date
      and d.day <= today
    group by 1
  )
  select jsonb_build_object(
    'months', coalesce(
      (select jsonb_agg(
         jsonb_build_object('month', to_char(s.month, 'YYYY-MM'), 'seconds', coalesce(t.seconds, 0), 'days', coalesce(t.days, 0))
         order by s.month)
       from series s left join totals t on t.month = s.month),
      '[]'::jsonb),
    'first_day', (select min(day) from public.study_days where user_id = auth.uid())
  );
$$;

revoke all on function public.get_monthly_study(date, integer) from public, anon;
grant execute on function public.get_monthly_study(date, integer) to authenticated;
