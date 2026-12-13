import test from 'node:test';
import assert from 'node:assert/strict';
import {runGrowth, respondToOffer} from './responsible-growth.mjs';

test('terms can be refused without charge or authority to dispatch',()=>{
 const t={fee:3,cap:2,service:10,baseline:7,proof:true,disclosed:true};
 assert.equal(respondToOffer(t).accepted,false);
 assert.equal(respondToOffer({...t,cap:3,proof:false}).accepted,false);
 assert.equal(respondToOffer({...t,cap:3,disclosed:false}).accepted,false);
 assert.equal(respondToOffer({...t,cap:3}).accepted,true);
});
test('partial visibility does not substitute for authorization',()=>{
 const x=runGrowth(501,'relational','stewardship','level',{seasons:12,bargaining:true,visibility:'partial'});
 assert.ok(x.metrics.bargainsRefused>0);
 assert.equal(x.metrics.bargainsAccepted,0);
 assert.equal(x.metrics.disclosedPartnerCost,0);
});
test('a supported opt-in can preserve service without hidden charges, over a longer matched horizon',()=>{
 const a=runGrowth(501,'relational','stewardship','advantage',{seasons:12});
 const b=runGrowth(501,'relational','stewardship','advantage',{seasons:12,bargaining:true});
 assert.equal(a.rounds.length,12);
 assert.deepEqual(b.rounds.map(r=>r.support),a.rounds.map(r=>r.support));
 assert.ok(b.metrics.lateService>a.metrics.lateService);
 assert.ok(b.metrics.bargainsAccepted>0);
 assert.equal(b.metrics.shiftedCost,0);
 assert.equal(b.metrics.unauthorized,0);
});
