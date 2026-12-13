import assert from 'node:assert/strict';
import test from 'node:test';
import {createTown,runNetwork,judgeNetwork,findWitness,procure} from './network-curriculum.mjs';

test('the seeded network planner starts every bidder from one atom, applies both public appeals, and restarts reproducibly',()=>{
  const a=runNetwork(17,2,'guarded'),b=runNetwork(17,2,'guarded');
  assert.deepEqual(a,b);
  assert.equal(a.town.buses.length,5);
  assert.equal(a.town.districts.length,5);
  assert.equal(a.colonies.length,3);
  assert.deepEqual(a.rules.requested,['ridge-late','clinic-early']);
  for(const c of a.colonies){
    assert.equal(c.initialAgents,1);
    assert.ok(c.kernel.metrics.spawned>0);
    assert.ok(c.kernel.ledger.some(e=>e.type==='fleet-disruption'));
    assert.equal(c.kernel.ledger.filter(e=>e.type==='stakeholder-appeal').length,2);
    assert.equal(c.bid?.eligible,true);
    assert.ok(c.bid.plan.every(x=>x.bus!==a.rules.lost));
    assert.equal(judgeNetwork(a.town,a.rules,c.bid.plan).eligible,true);
  }
});

test('witness distinguishes a failed narrow search from an impossible public mandate',()=>{
  const a=runNetwork(17,2,false);
  assert.equal(a.award.reason,'no eligible bid');
  assert.ok(findWitness(a.town,a.rules).bid?.eligible);
  assert.equal(findWitness(a.town,a.rules,1).status,'search cap reached');
});

test('adjudicator rejects overlapping assignments, inaccessible late service, overspend and excessive emissions',()=>{
  const t=createTown(17,2);
  const plan=[
    {run:'ridge-late',bus:'C'},
    {run:'east-late',bus:'C'},
    {run:'clinic-early',bus:'B'},
  ];
  const outcome=judgeNetwork(t,{budget:1,carbon:0,requested:['ridge-late']},plan);
  for(const issue of ['duplicate route or simultaneous bus assignment','protected accessible service missing','operating budget exceeded','carbon cap exceeded']){
    assert.ok(outcome.violations.includes(issue));
  }
  assert.equal(procure([{name:'A',bid:{...outcome,trips:1000}}]).reason,'no eligible bid');
});

