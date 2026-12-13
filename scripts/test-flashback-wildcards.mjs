import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { canonicalTeam, chooseWinners, isSmallerLineup, validateLineup } from '../flashback-logic.mjs';

// Exercise the same fast local projection used by the live board.
const source = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const context = vm.createContext({ isSmallerLineup });
for (const fn of ['compareFlashbackRecord','expandFlashbackLineupVariantsLocal','deriveFlashbackLeaderboardFromApproved']) {
  const start = source.indexOf('function ' + fn + '(');
  assert.notEqual(start, -1);
  vm.runInContext(source.slice(start, source.indexOf('\n}', start) + 2), context);
}
const wild = ['任意角色','任意生存','任意拐位'];
const [a,b,c] = ['露西','牙仙','可燃点'];
const record = (id, team, rounds = 2, group_code = 'zero', stage_id = 'a') => ({
  id, team, team_key: canonicalTeam(team), stage_id, group_code,
  status: 'approved', rounds, created_at: '2026-12-13T00:00:00Z'
});
function winners(rows) {
  const projected = context.deriveFlashbackLeaderboardFromApproved(rows, [],
    [{id:'a',version_id:'1'}, {id:'b',version_id:'2'}], [{id:'1'},{id:'2'}]);
  const summary = (list) => Array.from(list, r => [r.stage_id,r.id,Array.from(r.team)]).sort();
  assert.deepEqual(summary(projected), summary(chooseWinners(rows)));
  return projected;
}

for (const w of wild) {
  test(w + ' can fill up to three separate slots with a named carry', () => {
    validateLineup([a,w,w,w]);
    validateLineup([a,w,w,b+'/'+c]);
    assert.throws(() => validateLineup([a,w,w+'/'+c]));
    assert.throws(() => validateLineup([a,w,a]));
    assert.throws(() => validateLineup([a,w,b+'／'+a]));
    assert.throws(() => validateLineup([a,w,b+'/X',c+'/Y']));
    assert.equal(canonicalTeam([a,w,w]),canonicalTeam([w,a,w]));
    assert.notEqual(canonicalTeam([a,w,w]),canonicalTeam([a,w]));
  });

  test(w + ' consumes a separate slot per occurrence, P0 only', () => {
    const rows = [
      record('short',[a,w,w]), record('one',[a,b,c,w],1),
      record('covered',[a,b,w,w],0), record('slow',[w,w,a],4),
      {...record('late',[w,a,w]), created_at:'2026-12-13T01:00:00Z'},
      record('mixed',[a,...wild],1),
      record('p5short',[a,w,w],3,'max'),record('p5long',[a,b,w,w],2,'max')
    ];
    assert.deepEqual(Array.from(winners(rows), r=>r.id).sort(), ['mixed','one','p5long','p5short','short']);
  });

  test(w + ' keeps placements and surviving alternatives separate across stages', () => {
    const both = record('carried',[a,w,w,b+'/'+c]);
    const rows = [both,{...both,stage_id:'b'},record('faster',[w,a,b,w],1)];
    const visible = winners(rows).filter(r=>r.id==='carried');
    assert.equal(visible.length,2);
    assert.deepEqual([...visible.find(r=>r.stage_id==='a').team], [a,w,w,c]);
    assert.equal(visible.find(r=>r.stage_id==='b').team[3].split('/').length,2);
  });
}

test('all sorted lineups up to four slots agree with count-based inclusion', () => {
  const teams = [];
  function collect(team, options) {
    if (team.length) teams.push(team);
    if (team.length === 4) return;
    options.forEach((name,i)=>collect([...team,name],options.slice(i)));
  }
  collect([], [a,b,c,...wild].sort());
  for (const small of teams) for (const large of teams) {
    const expected = small.length < large.length && small.every(name =>
      small.filter(v=>v===name).length <= large.filter(v=>v===name).length);
    assert.equal(isSmallerLineup(small,large),expected);
  }
});
