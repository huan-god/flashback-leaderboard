-- Verified one-way carryover: 4.1 I (2290122) -> 4.2 III (2290126).
-- Both use battle 116400001 and boosters 1010/1009/1201. No other pair is enabled.
-- Keep each submission, proof and review in its original cycle. Revocations still apply.
create view public.flashback_rank_entries with (security_invoker=true) as
select s.id, s.player_id, s.credited_profile_id, s.credited_player, s.source_history_id,
       dest.id as stage_id, s.group_code, s.team, s.team_key, s.carry_name, s.rounds,
       s.created_at, s.related_url, s.resonance_ten, s.team_psychubes, s.team_resonance_codes,
       src.id as source_stage_id
from public.submissions s
join public.stages src on src.id=s.stage_id
join public.versions sv on sv.id=src.version_id and sv.archived_at is null
join public.stages dest on dest.challenge_id=src.challenge_id
join public.versions dv on dv.id=dest.version_id and dv.archived_at is null
where s.status='approved' and s.archived_at is null
and (dest.id=src.id or (
  src.id='30e5533f-8ca9-49df-887e-a05af75a007e' and dest.id='8e41ad60-be1e-44b7-a06e-9abc98552a54'
  and sv.code='4.1' and src.stage_no=1 and dv.code='4.2' and dest.stage_no=3
  and s.created_at<dv.opens_at and dv.opens_at<=now()
));
revoke all on public.flashback_rank_entries from public, anon, authenticated;
grant select on public.flashback_rank_entries to anon, authenticated;

-- Preserve the existing minimum-round, tie, alternative-slot and subset rules.
create or replace view public.flashback_current_lineups with (security_invoker=true) as
with candidates as (
  select s.id,s.stage_id,s.group_code,s.team_key,s.rounds,s.created_at,
         v.characters,coalesce(v.display_team,s.team) as displayed
  from public.flashback_rank_entries s
  left join lateral public.flashback_lineup_variants(s.team) v
    on s.source_history_id is null or cardinality(s.team)>1
), best as (
  select distinct on (stage_id,group_code,characters,case when characters is null then team_key end) *
  from candidates
  order by stage_id,group_code,characters,case when characters is null then team_key end,rounds,created_at,id
), live as (
  select a.id,a.stage_id,a.group_code,a.displayed
  from best a
  where a.group_code='max' or a.characters is null or not exists (
    select from best b where b.stage_id=a.stage_id and b.group_code=a.group_code
      and cardinality(b.characters)<cardinality(a.characters) and b.characters <@ a.characters
  )
), survivors as (
  select l.id,l.stage_id,l.group_code,m.slot,string_agg(distinct m.role,'/' order by m.role) as label
  from live l cross join lateral unnest(l.displayed) with ordinality m(role,slot)
  group by l.id,l.stage_id,l.group_code,m.slot
)
select id,stage_id,group_code,array_agg(label order by slot) as team
from survivors group by id,stage_id,group_code;

create or replace view public.leaderboard_records with (security_invoker=true) as
select r.id,r.player_id,w.stage_id,r.group_code,w.team,r.team_key,r.carry_name,
       r.rounds,r.created_at,coalesce(r.credited_player,p.display_name) as display_name,
       st.stage_no,st.name as stage_name,st.version_id,v.label as version_name,
       r.related_url,r.resonance_ten,r.team_psychubes,r.team_resonance_codes
from public.flashback_current_lineups w
join public.submissions r on r.id=w.id
left join public.profiles p on p.id=r.player_id
join public.stages st on st.id=w.stage_id
join public.versions v on v.id=st.version_id;

-- A carried run is also an incumbent for submissions and moderation.
CREATE OR REPLACE FUNCTION public.flashback_existing_lineup(p_stage_id uuid, p_group_code text, p_team text[], p_rounds integer, p_submitted_at timestamp with time zone DEFAULT NULL::timestamp with time zone)
 RETURNS TABLE(matched_team text[], incumbent_rounds integer)
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  select proposed.display_team, s.rounds
  from public.flashback_rank_entries s
  cross join lateral public.flashback_lineup_variants(s.team) as incumbent
  join public.flashback_lineup_variants(p_team) as proposed
    on proposed.characters = incumbent.characters
  where s.stage_id = p_stage_id and s.group_code = p_group_code
    and (s.source_history_id is null or cardinality(s.team) > 1)
    and cardinality(s.team) = cardinality(p_team)
    and (s.rounds < p_rounds
      or (s.rounds = p_rounds and (p_submitted_at is null or s.created_at <= p_submitted_at)))
  order by s.rounds, s.created_at, s.id, proposed.display_team
  limit 1;
$function$;

-- Only genuine native submissions own record-history events.
CREATE OR REPLACE FUNCTION flashback_private.reconcile_record_group(p_stage uuid, p_group text)
 RETURNS void
 LANGUAGE sql
 SET search_path TO ''
AS $function$
  with winners as materialized (
    select r.id, r.team_key, r.player_id
    from public.flashback_current_lineups w
    join public.submissions r on r.id = w.id and r.stage_id = w.stage_id
    where w.stage_id = p_stage and w.group_code = p_group
  ), closed as (
    update public.record_history h set lost_at = clock_timestamp()
    where h.stage_id = p_stage and h.group_code = p_group and h.lost_at is null
      and not exists (select from winners w where w.id = h.submission_id and w.team_key = h.team_key)
  )
  insert into public.record_history(stage_id, group_code, team_key, submission_id, player_id)
  select p_stage, p_group, w.team_key, w.id, w.player_id
  from winners w
  where not exists (
    select from public.record_history h
    where h.stage_id = p_stage and h.group_code = p_group and h.lost_at is null
      and h.submission_id = w.id and h.team_key = w.team_key
  );
$function$;

-- All-time player counters count one submission once even when shown in two periods.
create or replace view public.flashback_player_ranking_by_group with (security_invoker=true) as
 WITH approved_scores as (
         SELECT s.id,
            s.stage_id,
            s.group_code,
            s.team_key,
            COALESCE(s.player_id, s.credited_profile_id) AS participant_id,
            COALESCE(p_1.display_name, c_1.display_name) AS display_name
           FROM ((((public.submissions s
             JOIN public.stages st ON ((st.id = s.stage_id)))
             JOIN public.versions v ON (((v.id = st.version_id) AND (v.archived_at IS NULL))))
             LEFT JOIN public.profiles p_1 ON ((p_1.id = s.player_id)))
             LEFT JOIN public.credited_player_profiles c_1 ON ((c_1.id = s.credited_profile_id)))
          WHERE ((s.status = 'approved'::text) AND (s.archived_at IS NULL))
        ), participants as (
         SELECT approved_scores.participant_id,
            approved_scores.group_code,
            min(approved_scores.display_name) AS display_name
           FROM approved_scores
          GROUP BY approved_scores.participant_id, approved_scores.group_code
        ), historical as (
         SELECT s.participant_id,
            s.group_code,
            (count(DISTINCT ROW(h_1.stage_id, h_1.team_key)))::integer AS historical_count
           FROM (public.record_history h_1
             JOIN approved_scores s ON (((s.id = h_1.submission_id) AND ((s.stage_id = h_1.stage_id) AND (s.group_code = h_1.group_code) AND (s.team_key = h_1.team_key)))))
          GROUP BY s.participant_id, s.group_code
        ), present as (
         SELECT s.participant_id,
            s.group_code,
            (count(distinct r.id))::integer AS current_count
           FROM (public.leaderboard_records r
             JOIN approved_scores s ON ((s.id = r.id)))
          GROUP BY s.participant_id, s.group_code
        )
 SELECT p.participant_id AS player_id,
    p.group_code,
    p.display_name,
    COALESCE(h.historical_count, 0) AS historical_count,
    COALESCE(c.current_count, 0) AS current_count
   FROM ((participants p
     LEFT JOIN historical h USING (participant_id, group_code))
     LEFT JOIN present c USING (participant_id, group_code))
  WHERE ((COALESCE(h.historical_count, 0) > 0) OR (COALESCE(c.current_count, 0) > 0));

create or replace view public.player_ranking with (security_invoker=true) as
 WITH approved_scores as (
         SELECT s.id,
            s.stage_id,
            s.group_code,
            s.team_key,
            COALESCE(s.player_id, s.credited_profile_id) AS participant_id,
            COALESCE(p_1.display_name, c_1.display_name) AS display_name
           FROM ((((public.submissions s
             JOIN public.stages st ON ((st.id = s.stage_id)))
             JOIN public.versions v ON (((v.id = st.version_id) AND (v.archived_at IS NULL))))
             LEFT JOIN public.profiles p_1 ON ((p_1.id = s.player_id)))
             LEFT JOIN public.credited_player_profiles c_1 ON ((c_1.id = s.credited_profile_id)))
          WHERE ((s.status = 'approved'::text) AND (s.archived_at IS NULL))
        ), participants as (
         SELECT approved_scores.participant_id,
            min(approved_scores.display_name) AS display_name
           FROM approved_scores
          GROUP BY approved_scores.participant_id
        ), historical as (
         SELECT s.participant_id,
            (count(DISTINCT ROW(h_1.stage_id, h_1.group_code, h_1.team_key)))::integer AS historical_count
           FROM (public.record_history h_1
             JOIN approved_scores s ON (((s.id = h_1.submission_id) AND (s.stage_id = h_1.stage_id) AND (s.group_code = h_1.group_code) AND (s.team_key = h_1.team_key))))
          GROUP BY s.participant_id
        ), present as (
         SELECT s.participant_id,
            (count(distinct r.id))::integer AS current_count
           FROM (public.leaderboard_records r
             JOIN approved_scores s ON ((s.id = r.id)))
          GROUP BY s.participant_id
        )
 SELECT p.participant_id AS player_id,
    p.display_name,
    COALESCE(h.historical_count, 0) AS historical_count,
    COALESCE(c.current_count, 0) AS current_count
   FROM ((participants p
     LEFT JOIN historical h ON ((h.participant_id = p.participant_id)))
     LEFT JOIN present c ON ((c.participant_id = p.participant_id)))
  WHERE ((COALESCE(h.historical_count, 0) > 0) OR (COALESCE(c.current_count, 0) > 0));
