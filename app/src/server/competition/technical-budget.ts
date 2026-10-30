import type { CompetitionDefinition } from "../../competition/domain";
import { CompetitionError, type CompetitionActivation, type CompetitionBaseline } from "./control";
import { MAX_COMPETITION_RESULT_BYTES } from "./result-storage";

const DOCUMENT_BUDGET=800*1024;
const ATOMIC_WRITE_BUDGET=450;
const bytes=(value:unknown)=>Buffer.byteLength(JSON.stringify(value),"utf8");
/** A conservative storage/transaction bound, never a point cap or a participant policy.
 * Quantities/goals retain native safe-integer validation; exact decimal numerators,
 * denominators, original labels and all daily details are budgeted before activation. */
export function competitionTechnicalEstimate(definition:CompetitionDefinition) {
  const days=(Date.parse(definition.endDate+"T00:00:00Z")-Date.parse(definition.startDate+"T00:00:00Z"))/86400000+1;
  const months=(Number(definition.endDate.slice(0,4))-Number(definition.startDate.slice(0,4)))*12+Number(definition.endDate.slice(5,7))-Number(definition.startDate.slice(5,7))+1;
  const rules=definition.metrics.filter(r=>r.enabled);
  // Product of every decimal denominator plus the four monthly integer targets
  // is an upper bound on the reduced sum's denominator; allow quantity/sum digits.
  const exactDigits=rules.reduce((n,r)=>n+r.points.length+r.multiplier.length+r.factor.length,0)+28*months+64;
  const exact={numerator:"9",denominator:"9"};
  const contributions=rules.map(r=>({metricRuleId:r.id,name:r.name,quantity:Number.MAX_SAFE_INTEGER,mode:r.mode,points:r.points,multiplier:r.multiplier,factor:r.factor,goal:1_000_000,contribution:exact}));
  const dayBytes=bytes({dateKey:"9999-12-31",contributions,bonusEligible:true,goalsHit:4,bonus:exact,total:exact})+2*(exactDigits-1)*(rules.length+2);
  // The scorer retains every configured identity in private period totals,
  // including disabled/hidden rules. Shared totals retain selected board rules,
  // independently of whether those rules currently award points.
  const privateMetricTotals=Object.fromEntries(definition.metrics.map(r=>[r.id,Number.MAX_SAFE_INTEGER]));
  const sharedMetricTotals=Object.fromEntries(definition.metrics.filter(r=>r.showOnBoard).map(r=>[r.id,Number.MAX_SAFE_INTEGER]));
  const personBytes=definition.participantRepIds.reduce((n,id)=>n+bytes({repId:id,displayName:"",rank:1,total:exact,metricTotals:privateMetricTotals,days:[]})+bytes({repId:id,displayName:"",rank:1,total:exact,metricTotals:sharedMetricTotals})+4*(exactDigits-1)+days*(dayBytes+2)+256,0);
  return {days,months,estimatedResultBytes:personBytes+bytes(definition.participantRepIds)+4096,activationWrites:definition.participantRepIds.length*3+6};
}
export function assertCompetitionTechnicalBudget(definition:CompetitionDefinition,activation?:CompetitionActivation,baselines:CompetitionBaseline[]=[]) {
  const estimate=competitionTechnicalEstimate(definition);
  if(!Number.isFinite(estimate.estimatedResultBytes)||estimate.estimatedResultBytes>MAX_COMPETITION_RESULT_BYTES||estimate.activationWrites>ATOMIC_WRITE_BUDGET)
    throw new CompetitionError("INVALID",["This competition exceeds the atomic history/results storage budget. Use a shorter window, fewer participants or fewer metric rules."]);
  if(activation) {
    const metadataBytes=bytes({definition,activation});
    const baselineBytes=baselines.map(b=>bytes(b));
    const namesBytes=baselines.reduce((n,b)=>n+Buffer.byteLength(b.displayName,"utf8")*2,0);
    if(metadataBytes>DOCUMENT_BUDGET||baselineBytes.some(n=>n>DOCUMENT_BUDGET)||metadataBytes+baselineBytes.reduce((a,b)=>a+b,0)+baselines.length*2048>MAX_COMPETITION_RESULT_BYTES||
      estimate.estimatedResultBytes+namesBytes>MAX_COMPETITION_RESULT_BYTES)
      throw new CompetitionError("INVALID",["This competition's preserved inputs exceed the atomic storage budget. Shorten its window or reduce its participants/rules before activation."]);
  }
  return estimate;
}
