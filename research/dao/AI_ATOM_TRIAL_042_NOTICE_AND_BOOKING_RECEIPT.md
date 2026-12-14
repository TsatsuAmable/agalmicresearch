# AI organisational atom trial 042: a sent notice isn't a saved booking

2026-12-14 02:30 UK. Follow-up to 041, sealed continuation. Seed 202612140230; LCG 4070746477; mod 3=1 picks workshops from library / workshops / shift exchange. Director checked; no visible result payload/branch overlap. No real people, contact, transactions, appointments, costs or deployment.

## Frozen contract

Pursue client-visible correction or authorized fallback. Closed mock provider A/9, B/2 available with verified independent status. Two of six users meet deadline risk, one confirmed receipt and fresh signed B/2 acceptance (eligible currently), one A/9 legacy confirmation with channel receipt 'sent' not read, old signal not transferable. Need outcomes code project status and external replay: cannot count notification attempt as read, consent as booking or prior as commitment. If wrong revision hold confirmation and attempt authorized alternate delivery without identifiers. Confirm authoritative booking receipt only exactly matches B/2 new offer and consent; expiry before booking is explicit numeric half-open interval. Repeat two engineers produce pure function; fresh operator tests tradeoff using verified prospective case. No product launch or treating stakeholder model output as real.

Opaque key binds exact provider epoch, customer and offer version. Inputs are trusted typed synthetic application values, not raw external messages. Current authorized flag is externally adjudicated for that key. Notice enum independent from offer state. Accepted consent and confirmed booking-receipt markers are distinct, each key-matched and in [issuedAt,expiresAt), receipt no earlier than consent and neither may be future-dated. Late observation of a timely authenticated receipt is distinct from a dispatch at cutoff. One authorized next-channel attempt for the second person as stated in fixture, not proof it reaches them. No identifiers in aggregate. Distinguish confirmed loss from at-risk. The operations prompt's shorthand “expires 10:20 inclusive (10:20 too late)” was linguistically inconsistent; parenthetical explicitly defines 10:20 too late, and the frozen executable contract is unambiguous.

## Observed work vs mock effect

Three actual independent model contexts, same inherited config, model version not exposed, no tools. notice42_a/b independently produced pure status code, no claims of executed transport. Both passed all 18 external checks; exact source in runnable harness. Includes old revision, accepted but no final receipt, late or future receipt, read but not accepted, delayed observation, and privacy shape. Protocol only covers supported current authority and historical receipt for a matching offer still within authorized historical reporting context; it does not delete or retroactively invalidate a completed transaction on a previous holder.

notice42_ops proposed correct concurrent operations: escalate Person 1's already accepted offer for booking confirmation, use secure authorized fallback channel for Person 2 and seek fresh consent, accurately tell four waiting users there is no replacement. At 10:13: 6 invalid original offers, 2 tentative replacement holds, 1 verified replacement notice and explicit acceptance with intake acknowledgment only, 1 notice sent with delivery unverified and no fresh acceptance, 0 bookings. Its last tally phrase “1 verified B receipt” could be read in isolation as booking evidence; prior sentence and explicit zero confirm it referred to notice, not a booking receipt. For future operator reports use named columns. It would report zero **confirmed at cutoff** if no update and reconcile Person 1 before retry to avoid duplicate booking. No outcome after the stated clock was simulated in this operator probe. No actual service loss, receipt delivery, or retries established.

No new security, atom or constitution change. Passing pure-state checks neither proves notification delivery nor sufficient diligence in a real service. The result is a scoped, replayable handoff between service status semantics and an operations decision; do not promote it as actual customer continuity.

```js
const A=(()=>{function replacementStatus(s) {
  const { now, offer, authorized, consent, receipt } = s;
  const { key, issuedAt, expiresAt } = offer;
  const n = s.notice;
  const notice =
    n !== null &&
    n.key === key &&
    (n.state === 'sent' || n.state === 'delivered' || n.state === 'read')
      ? n.state
      : 'none';

  if (!authorized) return { status: 'hold', notice };

  const validConsent =
    consent !== null &&
    consent.accepted === true &&
    consent.key === key &&
    issuedAt <= consent.at &&
    consent.at < expiresAt &&
    consent.at <= now;

  if (
    validConsent &&
    receipt !== null &&
    receipt.confirmed === true &&
    receipt.key === key &&
    consent.at <= receipt.at &&
    receipt.at < expiresAt &&
    receipt.at <= now
  ) {
    return { status: 'booked', notice };
  }

  if (now >= expiresAt) return { status: 'expired', notice };
  return {
    status: validConsent ? 'awaiting_receipt' : 'awaiting_consent',
    notice,
  };
}
return replacementStatus;})();
const B=(()=>{function replacementStatus(s) {
  const { now, offer, authorized, consent, receipt } = s;
  const { key, issuedAt, expiresAt } = offer;
  const observed = s.notice;
  const notice =
    observed?.key === key &&
    ['sent', 'delivered', 'read'].includes(observed.state)
      ? observed.state
      : 'none';

  if (!authorized) return { status: 'hold', notice };

  const validConsent =
    consent?.key === key &&
    consent.accepted === true &&
    issuedAt <= consent.at &&
    consent.at < expiresAt &&
    consent.at <= now;

  if (
    validConsent &&
    receipt?.key === key &&
    receipt.confirmed === true &&
    consent.at <= receipt.at &&
    receipt.at < expiresAt &&
    receipt.at <= now
  ) {
    return { status: 'booked', notice };
  }

  if (now >= expiresAt) return { status: 'expired', notice };
  return { status: validConsent ? 'awaiting_receipt' : 'awaiting_consent', notice };
}
return replacementStatus;})();
const base={offer:{key:'mock-B',issuedAt:10,expiresAt:20},now:13,authorized:true,notice:null,consent:null,receipt:null};
const n=state=>({key:'mock-B',state});
const c=(at=11,key='mock-B',accepted=true)=>({key,at,accepted});
const r=(at=12,key='mock-B',confirmed=true)=>({key,at,confirmed});
const tests=[
 ['none',{},'awaiting_consent','none'],
 ['unauthorised offer',{authorized:false,notice:n('sent')},'hold','sent'],
 ['sent not read or consent',{notice:n('sent')},'awaiting_consent','sent'],
 ['delivery not read',{notice:n('delivered')},'awaiting_consent','delivered'],
 ['read not consent',{notice:n('read')},'awaiting_consent','read'],
 ['wrong revision muted',{notice:{key:'mock-A',state:'read'},consent:c(11,'mock-A')},'awaiting_consent','none'],
 ['fresh consent not booking',{consent:c()},'awaiting_receipt','none'],
 ['intake ack not booking',{consent:c(),receipt:r(12,'mock-B',false)},'awaiting_receipt','none'],
 ['old receipt cannot transfer',{consent:c(),receipt:r(12,'mock-A')},'awaiting_receipt','none'],
 ['future supposed consent',{consent:c(14)},'awaiting_consent','none'],
 ['before issue',{consent:c(9)},'awaiting_consent','none'],
 ['future receipt',{consent:c(),receipt:r(14)},'awaiting_receipt','none'],
 ['receipt earlier than consent',{consent:c(),receipt:r(10)},'awaiting_receipt','none'],
 ['inclusive issuedAt',{consent:c(10),receipt:r(10)},'booked','none'],
 ['normal booked',{consent:c(),receipt:r()},'booked','none'],
 ['historical booked after expiration',{consent:c(),receipt:r(19),now:22},'booked','none'],
 ['late receipt at expiry',{consent:c(),receipt:r(20),now:20},'expired','none'],
 ['old click and then expiry',{consent:c(11,'mock-A'),now:20},'expired','none']
];
function run(fn){return tests.map(([label,input,status,notice])=>{
 const actual=fn({...base,...input});
 if(Object.keys(actual).sort().join()!=='notice,status'||actual.notice!==notice||actual.status!==status)throw Error(label);
 return label;
}).length;}
return [run(A),run(B)];
```
