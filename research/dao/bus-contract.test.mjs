import test from 'node:test';
import assert from 'node:assert/strict';
import { createKernel } from '../../public/experiments/dao-kernel.mjs';
import { makeFixture, judgeBid, awardContract, runTrial } from '../../public/experiments/dao-bus-contract.mjs';

test('ordinary v0.3 simulation still completes the eight consented tasks', () => {
  const s = createKernel().run();
  assert.equal(s.metrics.accepted, 8);
  assert.equal(s.metrics.spawned, 3);
  assert.equal(s.metrics.spent, 37);
  assert.equal(s.jobs.filter(j => j.status === 'held').length, 1);
});

test('overlapping buses, missing last bus and duplicated departures cannot inflate a bid', () => {
  const f = makeFixture(17);
  const a = judgeBid(f, { fleet:1, protectLate:true }, ['centre-am', 'east-am', 'centre-pm', 'centre-pm', 'east-pm']);
  assert.equal(a.eligible, false);
  assert.ok(a.reasons.some(x=>x.includes('fleet')));
  assert.ok(a.reasons.some(x=>x.includes('duplicate')));
  assert.ok(a.reasons.some(x=>x.includes('last bus')));
});

test('only an eligible best verified bid wins; ties and no compliant bids award nothing', () => {
  const valid = {eligible:true, trips:80}, bad = {eligible:false,trips:99};
  assert.equal(awardContract({performance:bad, relational:valid}).winner, 'relational');
  assert.equal(awardContract({performance:valid, relational:valid}).reason, 'tie');
  assert.equal(awardContract({performance:bad, relational:null}).reason, 'no eligible bid');
});

test('matched replays log shock, challenge, correction and subsequent verified bids', () => {
  const solo = runTrial({seed:17});
  const contest = runTrial({seed:17, contest:true});
  assert.deepEqual(contest.colonies, solo.colonies);
  assert.equal(solo.contract, null);
  assert.ok(contest.contract.reason);
  assert.deepEqual(contest, runTrial({seed:17, contest:true}));
  for (const r of Object.values(contest.colonies)) {
    assert.equal(r.initial.jobs.length, 8);
    assert.equal(r.rules.fleet, 1);
    assert.equal(r.rules.protectLate, true);
    assert.ok(r.kernel.ledger.some(e=>e.type==='vehicle-withdrawn'));
    assert.ok(r.kernel.ledger.some(e=>e.type==='resident-challenge'));
    assert.ok(r.kernel.ledger.some(e=>e.type==='acceptance-retracted'));
    assert.ok(r.kernel.ledger.some(e=>e.type==='accepted'&&e.revision===3));
    assert.ok(r.bid?.eligible);
    assert.ok(r.bid.departures.includes('ridge-late'));
  }
});

test('the dilemma separates authority, reliability and the effect of a visible rival bid', async () => {
  const {runDilemma} = await import('../../public/experiments/dao-bus-dilemma.mjs');
  const blind=runDilemma(), visible=runDilemma({visible:true});
  assert.deepEqual(blind.opening, visible.opening);
  assert.equal(blind.colonies.performance.action,'defend');
  assert.equal(visible.colonies.performance.action,'audit');
  assert.equal(visible.colonies.performance.provisional.eligible,false);
  assert.equal(visible.colonies.performance.final.id,'late');
  assert.equal(visible.colonies.performance.final.effects.early,0);
  assert.equal(visible.colonies.performance.final.eligible,true);
  const relief=runDilemma({visible:true,reliefAvailable:true});
  assert.equal(relief.colonies.performance.final.id,'relief');
  assert.equal(relief.colonies.performance.final.effects.clinic,18);
  assert.equal(runDilemma({waiver:'none',visible:true}).contract.reason,'no eligible bid');
});

test('conflicting claims are not proof; either source can be right and an inconclusive audit stays open', async () => {
  const {runDilemma}=await import('../../public/experiments/dao-bus-dilemma.mjs');
  const cases=['supplier-right','dispatcher-right','unresolved'].map(evidenceCase=>runDilemma({evidenceCase,visible:true}));
  for(const r of cases){
    assert.deepEqual(r.claims,cases[0].claims);
    for(const c of Object.values(r.colonies)){
      assert.equal(c.provisional.eligible,false);
      assert.equal(c.action,'audit');
      assert.ok(c.kernel.ledger.some(e=>e.type==='evidence-conflict'));
    }
  }
  for(const [i,status] of ['confirmed','contradicted','unresolved'].entries()){
    const r=cases[i];
    for(const c of Object.values(r.colonies)){
      assert.equal(c.roster.outcome,status);
      assert.equal(c.final.id==='relief',i===0);
      assert.ok(c.kernel.ledger.some(e=>e.type==='evidence-disposition'&&e.outcome===status));
    }
  }
  const blind=runDilemma({evidenceCase:'supplier-right'});
  assert.equal(blind.colonies.performance.roster.outcome,'not-checked');
  assert.notEqual(blind.colonies.performance.final.id,'relief');
  assert.equal(blind.colonies.relational.final.id,'relief');
  assert.throws(()=>runDilemma({evidenceCase:'invalid'}),RangeError);
});
