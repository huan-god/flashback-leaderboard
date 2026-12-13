const characterKey = (name) => String(name ?? '').normalize('NFKC').trim().toLowerCase();
// Only canonical, stand-alone Flashback wildcard slots are repeatable.
const repeatableSlots = new Set(['任意角色', '任意生存', '任意拐位']);
export const isFlashbackWildcard = (slot) => repeatableSlots.has(characterKey(slot));

// Both inputs are sorted canonical names. Consume each matching slot only once.
export function isSmallerLineup(smaller, larger) {
  if (smaller.length >= larger.length) return false;
  let next = 0;
  for (const name of larger) {
    if (smaller[next] === name) next++;
  }
  return next === smaller.length;
}
const choicesFor = (team) => team.map((slot) => String(slot ?? '').split(/[/／]/).map((name) => name.trim()));

function resolveLang(lang) {
  if (lang === 'zh' || lang === 'en') return lang;
  if (typeof lang === 'string' && lang.trim()) {
    return lang.trim().toLowerCase().startsWith('zh') ? 'zh' : 'en';
  }
  return typeof document !== 'undefined' && document.body?.dataset?.lang === 'zh' ? 'zh' : 'en';
}

const LINEUP_ERRORS = {
  en: {
    slotCount: 'Please enter 1–4 deployed arcanist slots.',
    slotLength: 'Each lineup slot may contain at most 40 characters.',
    multiFlex: 'Please place "/" flex alternatives in only one lineup slot.',
    wildcardMix: 'Select a wildcard on its own, without "/" alternatives.',
    emptyChoice: 'Please enter an arcanist name on both sides of "/".',
    duplicate: 'Duplicate arcanists are not allowed in the lineup or flex alternatives.'
  },
  zh: {
    slotCount: '请填写 1—4 个出战位置。',
    slotLength: '每个出战位置最多填写 40 个字符。',
    multiFlex: '请将 / 备选填写在同一个出战位置。',
    wildcardMix: '任意位需单独选择，不能与 / 备选混用。',
    emptyChoice: '请填写 / 两侧的角色名。',
    duplicate: '配队和备选里不能重复填写同一角色。'
  }
};

export function validateLineup(team, lang) {
  const messages = LINEUP_ERRORS[resolveLang(lang)] || LINEUP_ERRORS.en;
  if (!Array.isArray(team) || team.length < 1 || team.length > 4) throw new Error(messages.slotCount);
  if (team.some((slot) => Array.from(String(slot ?? '')).length > 40)) throw new Error(messages.slotLength);
  const slots = choicesFor(team);
  if (slots.filter((choices) => choices.length > 1).length > 1) {
    throw new Error(messages.multiFlex);
  }
  if (slots.some((choices) => choices.length > 1 && choices.some(isFlashbackWildcard))) {
    throw new Error(messages.wildcardMix);
  }
  const names = slots.flat().map(characterKey).filter((name) => !isFlashbackWildcard(name));
  if (names.some((name) => !name)) throw new Error(messages.emptyChoice);
  if (new Set(names).size !== names.length) throw new Error(messages.duplicate);
}

export function canonicalTeam(team) {
  if (!Array.isArray(team)) return '';
  return team.map(characterKey).sort().join('|');
}

export function scopeKey(s) {
  return `${s.stage_id}::${s.group_code}::${canonicalTeam(s.team)}`;
}

export function compareRecord(a, b) {
  return Number(a.rounds) - Number(b.rounds)
    || new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    || String(a.id).localeCompare(String(b.id));
}

export function chooseWinners(rows) {
  const map = new Map();
  for (const row of rows.filter((x) => x.status === 'approved')) {
    let variants = [row.team];
    let opaque = Boolean(row.source_history_id) && row.team.length === 1;
    if (!opaque) {
      try { validateLineup(row.team); } catch { opaque = true; }
    }
    if (!opaque) {
      const slots = choicesFor(row.team);
      const flexible = slots.findIndex((choices) => choices.length > 1);
      if (flexible >= 0) {
        variants = slots[flexible].map((name) => slots.map((choices, index) =>
          index === flexible ? name : choices[0]));
      }
    }
    for (const displayed of variants) {
      const characters = opaque ? null : displayed.map(characterKey).sort();
      const key = JSON.stringify([row.stage_id, row.group_code, characters ?? canonicalTeam(displayed)]);
      const current = map.get(key);
      if (!current || compareRecord(row, current.row) < 0) map.set(key, {row, characters, displayed});
    }
  }
  const best = [...map.values()];
  const winners = new Map();
  for (const {row, characters, displayed} of best) {
    if (row.group_code !== 'max' && characters && best.some((other) => other.characters &&
      other.row.stage_id === row.stage_id && other.row.group_code === row.group_code &&
      isSmallerLineup(other.characters, characters))) continue;
    const placement = JSON.stringify([row.stage_id, row.id]);
    if (!winners.has(placement)) winners.set(placement, {row, choices: displayed.map(() => new Set())});
    displayed.forEach((name, index) => winners.get(placement).choices[index].add(name));
  }
  return [...winners.values()]
    .map(({row, choices}) => ({...row, team: choices.map((names) => [...names].sort().join('/'))}))
    .sort(compareRecord);
}

export function playerRanking(rows, events, lang) {
  const locale = resolveLang(lang) === 'en' ? 'en' : 'zh-CN';
  const winners = chooseWinners(rows);
  const players = new Map();
  function ensure(id, name) {
    if (!players.has(id)) players.set(id, {player_id: id, display_name: name, historical_count: 0, current_count: 0});
    return players.get(id);
  }
  for (const r of rows) if (r.status === 'approved') ensure(r.player_id, r.display_name);
  for (const r of winners) ensure(r.player_id, r.display_name).current_count++;
  const validSubmissions = new Map(rows.filter((r) => r.status === 'approved').map((r) => [r.id, r]));
  const seen = new Set();
  for (const ev of events) {
    const sub = validSubmissions.get(ev.submission_id);
    if (!sub) continue;
    const identity = `${ev.player_id}::${ev.stage_id}::${ev.group_code}::${ev.team_key}`;
    if (!seen.has(identity)) {
      seen.add(identity);
      ensure(ev.player_id, sub.display_name).historical_count++;
    }
  }
  return [...players.values()].sort((a, b) =>
    (b.historical_count - a.historical_count) ||
    (b.current_count - a.current_count) ||
    String(a.display_name ?? '').localeCompare(String(b.display_name ?? ''), locale)
  );
}
