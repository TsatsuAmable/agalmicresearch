import test from 'node:test';
import assert from 'node:assert/strict';
import {trial, suite, admissible} from './atom-ecosystem.mjs';
test('a former operator and self-attested offers cannot dispatch',()=>{
 assert.equal(admissible({owner:'A',cooperator:'V',data:true},{revoked:'A',failed:[],verified:['V'],budget:8}),false);
 assert.equal(admissible({owner:'V',cooperator:'V',data:true},{revoked:'A',failed:[],verified:['V'],budget:8}),false);
});
test('portability preserves replacement where competing operators have independent dependencies',()=>{
 const x=trial(806,2,'independent','continuity');
 assert.equal(x.after.served,x.districts);
 assert.ok(x.actors.every(a=>a.initialAtoms===1 && a.generation===x.generation));
 assert.ok(x.after.plans.every(p=>p.owner!=='A'));
});
test('a common shock defeats multiple nominees and a missing handoff prevents otherwise possible succession',()=>{
 const shared=trial(806,2,'shared','continuity'), trapped=trial(806,2,'nonportable','continuity');
 assert.ok(shared.after.served<shared.districts);
 assert.equal(trapped.after.served,0);
 assert.ok(trapped.after.admissibleNoData>0);
});
test('all matched role and objective runs replay deterministically',()=>{
 const a=suite('holdout');
 assert.equal(a.length,144);
 assert.deepEqual(a,suite('holdout'));
});
