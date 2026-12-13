-- Stand-alone wildcard slots can repeat in Flashback only. Do not relax
-- is_valid_team: Mane, co-carries and historical carry names share that validator.
set local lock_timeout = '5s';

create or replace function public.flashback_valid_lineup(members text[])
returns boolean
language sql immutable
set search_path to ''
as $function$
  with slots as (
    select regexp_split_to_array(normalize(value, NFKC), '/') as choices
    from unnest(members) as member(value)
  ), names as (
    select lower(btrim(value)) as name, cardinality(choices) as n
    from slots cross join lateral unnest(choices) as choice(value)
  ), marked as (
    select *, name in ('任意角色','任意生存','任意拐位') as wildcard from names
  )
  select coalesce(cardinality(members) between 1 and 4 and array_ndims(members) = 1, false)
    and not exists (
      select from unnest(members) as member(value)
      where value is null or char_length(btrim(value)) not between 1 and 40
    )
    and (select count(*) from slots where cardinality(choices) > 1) <= 1
    and (
      select count(*) filter (where not wildcard) = count(distinct name) filter (where not wildcard)
        and count(*) filter (where not wildcard and n = 1) > 0
        and coalesce(bool_and(name <> '' and case when wildcard then n = 1 else
          -- Aliases entered in the picker are converted to the three stored labels.
          name !~ '^(任意|有拐力|自由|随意|补位|拐位|生存位|治疗位|any\y|flex\y|wildcard\y|sustain$|healer$|support$|buffer$)'
        end), false)
      from marked
    );
$function$;

-- Preserve single-cell historical shorthand. For normal entries this replaces
-- the shared no-duplicates check and the older explicit-lineup check in one step.
alter table public.submissions
  drop constraint submissions_team_check,
  drop constraint flashback_explicit_lineup_check,
  add constraint submissions_team_check check (
    public.flashback_valid_lineup(team)
    or (source_history_id is not null and cardinality(team) = 1 and public.is_valid_team(team))
  ),
  add constraint flashback_named_carry_check check (
    lower(normalize(carry_name, NFKC)) !~ '(^|[/、])\s*(任意|有拐力|自由|随意|补位|拐位|生存位|治疗位|any\y|flex\y|wildcard\y|(sustain|healer|support|buffer)\s*($|[/、]))'
  );

-- Only the team guard changes. The admin check, locks and distinct carry check remain.
CREATE OR REPLACE FUNCTION public.edit_submission(p_id uuid, p_stage_id uuid, p_group text, p_team text[], p_carry text, p_rounds integer, p_credited_player text, p_related_url text, p_resonance_ten boolean)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  old_record public.submissions%rowtype;
begin
  if not (select public.is_admin()) then raise exception '仅管理员可以编辑成绩'; end if;
  perform pg_advisory_xact_lock(hashtextextended('flashback submissions moderation', 0));
  select * into old_record from public.submissions where id = p_id and archived_at is null for update;
  if not found then raise exception '成绩已删除或不存在'; end if;
  if not public.flashback_valid_lineup(p_team)
    and not (old_record.source_history_id is not null and cardinality(p_team) = 1 and public.is_valid_team(p_team))
  then raise exception '请填写 1—4 项有效配队内容，具体角色不能重复，任意位需单独选择'; end if;
  if not public.is_valid_team(regexp_split_to_array(p_carry, '[/／、]')) then
    raise exception '请填写有效的主 C，共同主 C 用 / 分隔';
  end if;
  if old_record.source_history_id is null and not public.team_has_carry(p_team, p_carry) then
    raise exception '主 C 必须出现在配队中';
  end if;
  perform v.id from public.versions v
  where v.archived_at is null and exists (
    select from public.stages st where st.version_id = v.id and st.id in (old_record.stage_id, p_stage_id)
  ) order by v.id for share;
  if not exists (
    select from public.stages st join public.versions v on v.id = st.version_id
    where st.id = p_stage_id and v.archived_at is null
  ) or not exists (
    select from public.stages st join public.versions v on v.id = st.version_id
    where st.id = old_record.stage_id and v.archived_at is null
  ) then
    raise exception '关卡不存在或版本已删除';
  end if;
  update public.submissions set stage_id = p_stage_id, group_code = p_group, team = p_team,
    carry_name = btrim(p_carry), rounds = p_rounds,
    resonance_ten = p_group = 'zero' and coalesce(p_resonance_ten, old_record.resonance_ten),
    credited_player = nullif(btrim(p_credited_player), ''), related_url = nullif(btrim(p_related_url), '')
  where id = p_id;
  if old_record.status = 'approved' then
    perform flashback_private.reconcile_record_group(old_record.stage_id, old_record.group_code);
    if (old_record.stage_id, old_record.group_code) is distinct from (p_stage_id, p_group) then
      perform flashback_private.reconcile_record_group(p_stage_id, p_group);
    end if;
  end if;
end;
$function$;

-- Preserve stage/group boundaries, exact team ties, and alternative-by-slot display.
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
      -- Array containment is only a prefilter. Each slot must match a separate occurrence.
      and not exists (
        select unnest(b.characters) except all select unnest(a.characters)
      )
  )
), survivors as (
  select l.id,l.stage_id,l.group_code,m.slot,string_agg(distinct m.role,'/' order by m.role) as label
  from live l cross join lateral unnest(l.displayed) with ordinality m(role,slot)
  group by l.id,l.stage_id,l.group_code,m.slot
)
select id,stage_id,group_code,array_agg(label order by slot) as team
from survivors group by id,stage_id,group_code;

-- Abort atomically if the two modes diverge from the intended validation.
do $checks$
declare
  label text;
  example text[];
begin
  foreach label in array array['任意角色','任意生存','任意拐位'] loop
    example := array['露西',label,label,'牙仙/可燃点'];
    if not public.flashback_valid_lineup(example)
       or not public.flashback_valid_lineup(array['露西',label,label,label])
       or public.is_valid_team(example)
       or public.flashback_valid_lineup(array['露西',label||'/牙仙',label])
       or (select count(*) from public.flashback_lineup_variants(example)
           where cardinality(array_positions(characters,label)) = 2
             and display_team[2] = label and display_team[3] = label) <> 2
    then raise exception 'Unexpected wildcard behavior for %',label; end if;
  end loop;
  if public.flashback_valid_lineup(array['露西','露西','任意角色'])
    or public.flashback_valid_lineup(array['露西','露西/牙仙','任意角色'])
    or public.flashback_valid_lineup(array['露西','牙仙/可燃点','苏芙比/气球派对'])
    or public.flashback_valid_lineup(array['任意生存','任意拐位'])
  then raise exception 'Invalid lineup accepted'; end if;
end;
$checks$;
