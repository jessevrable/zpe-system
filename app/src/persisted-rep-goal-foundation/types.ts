import type {
  B035_BASELINE_WINDOWS,
  B035_GOAL_METRICS,
  B035_LIFECYCLE_STATUS_VALUES,
  B035_PRODUCTION_CLASSIFICATIONS,
} from "./boundary";

export type B035LifecycleStatus = (typeof B035_LIFECYCLE_STATUS_VALUES)[number];

export type B035ProductionClassification =
  (typeof B035_PRODUCTION_CLASSIFICATIONS)[number];

export type B035GoalMetric = (typeof B035_GOAL_METRICS)[number];

export type B035BaselineWindow = (typeof B035_BASELINE_WINDOWS)[number];

export type B035RecordState = Readonly<{
  createdAt: string;
  updatedAt: string;
}>;

export type B035LifecycleContext = Readonly<{
  lifecycleStatus: B035LifecycleStatus;
  productionClassification: B035ProductionClassification;
  historicalPreservationRequired: true;
  repIdReusable: false;
}>;

export type B035RepFoundationRecord = B035RecordState &
  Readonly<{
    id: string;
    repIdentityReference: string;
    displayName: string;
    lifecycleContext: B035LifecycleContext;
    notes: string;
  }>;

export type B035GoalAuthorityContext =
  | "MANAGER_CONTROLLED_EXPECTATION"
  | "ADMIN_CONTROLLED_EXPECTATION";

export type B035OfficialGoalRecord = B035RecordState &
  Readonly<{
    id: string;
    repIdentityReference: string;
    periodKey: string;
    metric: B035GoalMetric;
    targetValue: number;
    unresolvedGoal: boolean;
    zeroValueGoal: boolean;
    authorityContext: B035GoalAuthorityContext;
    notes: string;
  }>;

export type B035PrivatePlanningTargetRecord = B035RecordState &
  Readonly<{
    id: string;
    repIdentityReference: string;
    periodKey: string;
    metric: B035GoalMetric;
    targetValue: number;
    baselineWindow: B035BaselineWindow;
    privateByDefault: true;
    userControlled: true;
    officialGoalMutationAllowed: false;
    operationalTruthMutationAllowed: false;
    sharedOutputFeedAllowed: false;
    notes: string;
  }>;

export type B035PersistedFoundationState = Readonly<{
  version: 1;
  reps: readonly B035RepFoundationRecord[];
  officialGoals: readonly B035OfficialGoalRecord[];
  planningTargets: readonly B035PrivatePlanningTargetRecord[];
}>;

export type B035ValidationIssue = Readonly<{
  field: string;
  message: string;
}>;

export type B035ValidationResult = Readonly<{
  valid: boolean;
  issues: readonly B035ValidationIssue[];
}>;

export type B035RepRecordInput = Readonly<{
  id?: string;
  repIdentityReference: string;
  displayName: string;
  lifecycleStatus: B035LifecycleStatus;
  productionClassification: B035ProductionClassification;
  notes: string;
}>;

export type B035OfficialGoalInput = Readonly<{
  id?: string;
  repIdentityReference: string;
  periodKey: string;
  metric: B035GoalMetric;
  targetValue: number;
  unresolvedGoal: boolean;
  zeroValueGoal: boolean;
  authorityContext: B035GoalAuthorityContext;
  notes: string;
}>;

export type B035PrivatePlanningTargetInput = Readonly<{
  id?: string;
  repIdentityReference: string;
  periodKey: string;
  metric: B035GoalMetric;
  targetValue: number;
  baselineWindow: B035BaselineWindow;
  notes: string;
}>;
