-- Keep the three slots together. The sole possible row also pins active=true
-- in each foreign key, so hiding a selected boss cannot break a live rotation.
create unique index mane_maps_id_active_idx on public.mane_maps (id, active);

create table public.mane_total_maps (
  active boolean primary key default true check (active),
  map_1 uuid not null,
  map_2 uuid not null,
  map_3 uuid not null,
  constraint mane_total_maps_distinct check (map_1 <> map_2 and map_1 <> map_3 and map_2 <> map_3),
  foreign key (map_1, active) references public.mane_maps (id, active),
  foreign key (map_2, active) references public.mane_maps (id, active),
  foreign key (map_3, active) references public.mane_maps (id, active)
);

alter table public.mane_total_maps enable row level security;
revoke all on public.mane_total_maps from public, anon, authenticated;
grant select on public.mane_total_maps to anon, authenticated;
grant update (map_1, map_2, map_3) on public.mane_total_maps to authenticated;
create policy "Public current bosses" on public.mane_total_maps
  for select to anon, authenticated using (true);
create policy "Mane admins change current bosses" on public.mane_total_maps
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- 4.2 reuses two existing 4.1 leaderboards, including their approved records.
insert into public.mane_total_maps (map_1, map_2, map_3) values (
  (select id from public.mane_maps where section = 'new' and edition = '4.2' and name = '时代遗留物'),
  (select id from public.mane_maps where section = 'new' and edition = '4.1' and name = '生命的饥馑'),
  (select id from public.mane_maps where section = 'new' and edition = '4.1' and name = '神话的遗闻')
);
