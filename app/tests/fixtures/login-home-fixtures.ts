import { buildHomeProgressModel as buildPersonalProgressModel } from "../../src/august-mvp-shell/activity/home-projection";
import { PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY, type ActivityOfficialRow } from "../../src/august-mvp-shell/activity/types";
import type { RepId, UserId } from "../../src/august-mvp-shell/mvp-setup/types";

// In-memory source fixtures only. These are never written to an Activity service.
const repId = "rep-login-home-fixture" as RepId;
const now = new Date("2026-10-14T17:00:00Z");
export const homeFixtureActivityRow: ActivityOfficialRow = {
  id: "synthetic-zero", date: "2026-10-14",
  actingUser: { userId: "user-login-home-fixture" as UserId, displayName: "Synthetic User" },
  activityOwnerRep: { repId, displayName: "Synthetic Rep" },
  userRepMappingStatus: "RESOLVED_SELF_ENTRY", selfEntry: true,
  status: "PRODUCTION_OFFICIAL_ACCEPTED", createdAt: now.toISOString(), updatedAt: now.toISOString(),
  editCount: 0, editReviewState: "INSIDE_SELF_EDIT_WINDOW",
  values: { calls: 0, talkTimeMinutes: 0, policyQuotes: 0, soldPolicies: 0, soldAllstateItems: 0, soldNonAllstateItems: 0, soldAllstatePremium: 0, soldNonAllstatePremium: 0, totalHouseholdsSold: 0, bundledHouseholds: 0, financialServicesReferrals: 0 },
  householdDetail: "", detailCompletion: { soldAllstatePremiumProvided: true, soldNonAllstatePremiumProvided: true, householdDetailProvided: true },
  sourceProvenance: { sourceChannel: "ACTIVITY_PAGE_FORM", sourceDocuments: [], productionPersistence: true, officialProductionPersistence: true, appLocalOnly: false, dogfoodMigrated: false, boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY },
  boundary: PRODUCTION_ACTIVITY_TRUTH_SLICE_BOUNDARY, storageMode: "FIRESTORE_FIRST_ACTIVITY_TRUTH_SLICE",
  productionPersistence: true, officialProductionPersistence: true,
  officialActivityState: true, sharedVisibleActivityState: false, feedsPersonalRepStats: true,
  feedsOfficialStats: false, feedsLeaderboard: false, feedsCompetitionStandings: false,
  feedsOperatingOverviewOfficialMetrics: false, feedsReportsOrExports: false,
  feedsCompensation: false, feedsCrmOrAllstate: false,
};

export function homeFixture(kind: "checking" | "protected" | "available", entered = false, row = homeFixtureActivityRow) {
  return {
    displayName: "Synthetic Rep", storageKind: kind, targetValue: undefined,
    progressModel: buildPersonalProgressModel({ activityReadState: { kind }, dailyGoals: [], goal: undefined, now, repId, rows: entered ? [row] : [] }),
  };
}
