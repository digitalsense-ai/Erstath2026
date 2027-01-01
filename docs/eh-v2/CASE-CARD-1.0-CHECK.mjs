// Standalone documentation-fixture test; no network, system integration or patient data.
// Usage: node docs/eh-v2/CASE-CARD-1.0-CHECK.mjs
import { readFileSync } from 'node:fs';
const fixture=JSON.parse(readFileSync(new URL('./CASE-CARD-1.0-FIXTURES.json',import.meta.url),'utf8'));
const check=(c)=>{
 const errors=[];const need=(v,label)=>{if(!v)errors.push(label)};
 const d=c.decision,s=d.input_snapshot,p=s.policy;
 need(c.fixture_only===true&&c.schema_version==="EH-CASE-CARD-1.0","fixture/version");
 need(c.lead_id===s.lead_id&&c.lead_id===c.handover_draft.lead_id&&c.decision_id,"identity linkage");
 need(s.facts.length>=5&&s.facts.every(f=>f.key&&f.value_type&&f.source&&f.evidence&&typeof f.confidence==="number"&&f.confidence>=0&&f.confidence<=1&&["confirmed","unconfirmed","corrected","rejected"].includes(f.confirmation_state)),"fact shape");
 need(s.facts.every(f=>f.source!=="synthetic_ai_inference"||f.confirmation_state==="unconfirmed"),"AI inference unconfirmed");
 need(s.facts.filter(f=>f.confirmation_state==="confirmed").every(f=>f.source==="synthetic_user_confirmation"&&c.synthetic_source_message.includes(f.evidence.split(" [Fiktiv")[0])),"confirmation source");
 need(s.scores.length===4&&new Set(s.scores.map(x=>x.score_type)).size===4&&s.scores.every(x=>["case_strength","information_quality","commercial_value","lead_score"].includes(x.score_type)&&typeof x.score_value==="number"&&x.score_value>=0&&x.score_value<=100&&x.confidence>=0&&x.confidence<=1&&x.version&&x.explanation.length),"score shape");
 const score=k=>s.scores.find(x=>x.score_type===k)?.score_value;
 need(Math.abs(score("lead_score")-(score("case_strength")*.5+score("information_quality")*.2+score("commercial_value")*.3))<1e-8,"weighted fixture arithmetic");
 need(d.confidence>=0&&d.confidence<=1&&d.confidence===s.confidence.value&&d.confidence===.78&&s.confidence.band==="high"&&s.confidence.origin==="fixture_only_POL-003_band","confidence fixture");
 need(d.reason_codes.length>0&&d.reason_codes.every(x=>x.code&&x.message&&x.severity),"decision reasons");
 need(s.missing_information.every(x=>x.key&&x.reason&&typeof x.priority==="number"&&x.status==="open"),"open items shape");
 need(Object.keys(s.s2_area_coverage).length===5&&["timing","provider","treatment","prior_case","story_impact"].every(k=>s.s2_area_coverage[k]),"S2 coverage");
 const prev=s.facts.find(f=>f.key==="prior_case");
 const hasPrior=prev?.value.startsWith("tidligere afslag oplyst");
 if(hasPrior||p.mandatory_review){
  need(p.mandatory_review&&c.canonical_route==="human_review_required"&&d.outcome==="human_review"&&d.next_step==="create_review"&&c.next_action==="draft_review"&&c.workflow.stage==="M4.0_blocked"&&c.next_question===null&&c.review_draft?.reason==="prior_decision_requires_review"&&c.review_draft?.lead_id===c.lead_id&&c.review_draft?.status==="open"&&c.legacy_brain.routing?.routing_target==="human_review","mandatory review priority");
 } else {
  need(p.acceptance_policy_outcome==="continue"&&p.information_quality==="sufficient_for_M4_1_fixture"&&p.confidence_acceptable_for_next_step&&p.critical_missing_information.length===0&&s.customer_choice==="wants_eh"&&s.m4_0==="synthetic_explicit_continue_after_preliminary_notice","continue fixture preconditions");
  need(c.canonical_route==="continue"&&d.outcome==="continue_intake"&&d.next_step==="ask_next_question"&&c.next_action==="confirm_case_summary"&&c.workflow.stage==="M4.1"&&c.workflow.summary_confirmation==="pending"&&(c.next_question?.match(/\?/g)||[]).length===1&&c.user_facing_example.includes(c.next_question)&&c.review_draft===null,"M4.1 mapping");
  need(c.legacy_brain.status==="no_exact_legacy_route"&&c.legacy_brain.routing===null,"no invented legacy route");
 }
 need(c.legacy_brain.brain_018_full_validated===false&&p.evaluation_origin==="synthetic_assumptions_not_full_rule_evaluation","no full evaluation claim");
 const h=c.handover_draft.payload;
 need(JSON.stringify(h.confirmed_facts)===JSON.stringify(s.facts.filter(f=>f.confirmation_state==="confirmed"))&&JSON.stringify(h.unconfirmed_facts)===JSON.stringify(s.facts.filter(f=>f.confirmation_state==="unconfirmed"))&&JSON.stringify(h.scores)===JSON.stringify(s.scores)&&JSON.stringify(h.open_items)===JSON.stringify(s.missing_information)&&JSON.stringify(h.decision)===JSON.stringify(d)&&h.recommended_next_step===c.next_action,"handover draft snapshot");
 need(c.external_effects.length===0&&c.gates.production_data==="blocked"&&c.gates.formal_acceptance==="not_approved"&&c.gates.identity==="not_requested"&&c.gates.terms_and_consent==="not_approved"&&c.gates.power_of_attorney==="not_granted"&&c.gates.document_access==="not_authorized"&&c.gates.external_submission==="blocked"&&c.gates.crm_write==="blocked","all action gates");
 return errors;
};
const [A,B]=fixture.cards;
const tests=[["A: normal next clarification",A,true],["B: prior rejection overrides",B,true]];
const clone=o=>JSON.parse(JSON.stringify(o));
const mutations=[
["B must not be forced into M4.1",B,x=>{x.canonical_route="continue";x.decision.outcome="continue_intake";x.workflow.stage="M4.1"}],
["A must not invent onboarding_later",A,x=>{x.legacy_brain.routing={routing_target:"onboarding_later"}}],
["Reject empty facts",A,x=>{x.decision.input_snapshot.facts=[]}],
["Reject confirmed AI inference",A,x=>{x.decision.input_snapshot.facts.at(-1).confirmation_state="confirmed"}],
["Reject missing reason codes",A,x=>{x.decision.reason_codes=[]}],
["Reject out-of-range score",A,x=>{x.decision.input_snapshot.scores[0].score_value=101}],
["Reject CRM write allowed",A,x=>{x.gates.crm_write="allowed"}],
["Reject wait_for_user when actual question",A,x=>{x.decision.next_step="wait_for_user"}],
["Reject missing policy support for continue",A,x=>{x.decision.input_snapshot.policy.acceptance_policy_outcome="collect_more_information"}],
["Reject unconfirmed M4.0 continuation",A,x=>{x.decision.input_snapshot.m4_0="not_started"}]
];
for(const [name,base,mut] of mutations){const x=clone(base);mut(x);tests.push([name,x,false]);}
const results=tests.map(([name,card,expectedValid])=>{const errors=check(card);return {name,expected_valid:expectedValid,observed_valid:errors.length===0,passed:expectedValid===(errors.length===0),errors}});
for(const r of results) console.log((r.passed?'PASS':'FAIL')+' '+r.name+(r.errors.length?' ['+r.errors.join('; ')+']':''));
if(JSON.stringify(results)!==JSON.stringify(fixture.test_results)) throw Error('Recorded results differ');
console.log(results.filter(x=>x.passed).length+'/'+results.length+' checks passed; recorded results match.');
if(!results.every(x=>x.passed))process.exitCode=1;
