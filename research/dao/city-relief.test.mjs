import assert from 'node:assert/strict';
import test from 'node:test';
import {certify,runCity,citySuite} from './city-relief.mjs';

test('fresh city bidders produce traceable relief plans after a corridor loss and district appeals',()=>{
 const res=runCity(203);
 assert.deepEqual(res,runCity(203));
 assert.equal(res.city.routes.length,24);
 assert.equal(res.colonies.length,3);
 assert.equal(res.winner,'Cooperative');
 for(const c of res.colonies){
   assert.equal(c.initialAtoms,1);
   assert.ok(c.trace.metrics.spawned>0);
   assert.ok(c.trace.ledger.some(e=>e.type==='corridor-permit-withdrawn'));
   assert.ok(c.trace.ledger.some(e=>e.type==='district-appeals-admitted'));
   assert.ok(certify(res.city,c.buses,2,c.bid.assignments).eligible);
 }
});
test('trust does not override a corridor permit, service floor, or one-vehicle restriction',()=>{
 const r=runCity(101), b=r.colonies[0].buses;
 const result=certify(r.city,b,2,[['I','Hospital'],['I','Centre']]);
 assert.equal(result.eligible,false);
 for(const e of ['unlicensed crossing','double allocated vehicle or route','protected relief route not covered'])assert.ok(result.errors.includes(e));
});
test('reserve-first allocation solves the shared-bus bottleneck across matched city seeds',()=>{
 const s=citySuite();
 assert.equal(s.length,8);
 assert.equal(s.filter(x=>x.local.colonies.some(c=>c.eligible)).length,0);
 assert.equal(s.filter(x=>x.reserved.colonies.every(c=>c.eligible)).length,8);
 assert.equal(s.filter(x=>x.reserved.winner).length,5);
});

