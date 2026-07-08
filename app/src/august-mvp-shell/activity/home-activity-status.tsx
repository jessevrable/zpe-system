"use client";

import Link from "next/link";
import { useMemo } from "react";
import { usePrivatePlanningSession } from "../goals";
import { getActiveCompetitionStandingsModel } from "../leaderboard";
import {
  type DailyActivityGoal,
  currentRep,
  currentRepOfficialGoal,
  getTeamForRep,
  setupData,
} from "../mvp-setup";
import { resolveSaiPlanningTargetProgress } from "../stats/goal-progress";
import {
  buildPersonalProgressModel,
  type PersonalProgressModel,
} from "../stats/personal-progress";
import type {
  GoalProgressResult,
  PeriodMetricRollup,
  PyramidProgressResult,
} from "../stats/types";
import type { ActivityOfficialRow, ActivityRowValues } from "./types";
import {
  type ActivityRepositoryDurableStorageStatus,
  useActivityRepository,
} from "./activity-repository";
import { getTodayDateValue } from "./validation";

const wholeFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});
const oneDecimalFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  minimumFractionDigits: 0,
});

type Tone = "healthy" | "caution" | "action" | "neutral" | "secondary";

type DailyTargetMetric = Extract<
  DailyActivityGoal["metric"],
  "CALLS" | "TALK_TIME_MINUTES" | "POLICY_QUOTES" | "SOLD_POLICIES"
>;

type DailyTargetPlan = {
  currentValue: number | undefined;
  field: keyof ActivityRowValues;
  label: string;
  metric: DailyTargetMetric;
  targetValue: number | undefined;
  unitLabel?: string;
};

type StorageKind = ActivityRepositoryDurableStorageStatus["kind"];
type PyramidLayerState = "empty" | "in-progress" | "complete" | "protected";

type MountainPoint = {
  x: number;
  y: number;
};

const dailyTargetConfig: readonly {
  field: keyof ActivityRowValues;
  label: string;
  metric: DailyTargetMetric;
  unitLabel?: string;
}[] = [
  { field: "calls", label: "Calls", metric: "CALLS" },
  { field: "policyQuotes", label: "Quotes", metric: "POLICY_QUOTES" },
  { field: "talkTimeMinutes", label: "Talk Time", metric: "TALK_TIME_MINUTES", unitLabel: "min" },
  { field: "soldPolicies", label: "Policies", metric: "SOLD_POLICIES" },
];

const mountainRoutePoints: readonly MountainPoint[] = [
  { x: 54, y: 250 },
  { x: 132, y: 220 },
  { x: 226, y: 230 },
  { x: 312, y: 184 },
  { x: 414, y: 198 },
  { x: 512, y: 128 },
  { x: 628, y: 74 },
];

const pyramidSvgLayers: readonly {
  metric: DailyTargetMetric;
  points: string;
  valueX: number;
  valueY: number;
  labelX: number;
  labelY: number;
}[] = [
  {
    labelX: 180,
    labelY: 252,
    metric: "CALLS",
    points: "22,226 338,226 356,274 4,274",
    valueX: 180,
    valueY: 266,
  },
  {
    labelX: 180,
    labelY: 194,
    metric: "POLICY_QUOTES",
    points: "56,166 304,166 334,216 26,216",
    valueX: 180,
    valueY: 208,
  },
  {
    labelX: 180,
    labelY: 136,
    metric: "TALK_TIME_MINUTES",
    points: "94,106 266,106 296,156 64,156",
    valueX: 180,
    valueY: 150,
  },
  {
    labelX: 180,
    labelY: 76,
    metric: "SOLD_POLICIES",
    points: "144,34 216,34 254,96 106,96",
    valueX: 180,
    valueY: 90,
  },
];

function formatWhole(value: number): string {
  return wholeFormatter.format(value);
}

function formatDecimal(value: number): string {
  return oneDecimalFormatter.format(value);
}

function formatSigned(value: number, suffix = ""): string {
  const sign = value > 0 ? "+" : "";

  return `${sign}${formatDecimal(value)}${suffix}`;
}

function formatPercent(value: number): string {
  return `${formatWhole(value * 100)}%`;
}

function formatDailyValue(value: number | undefined, unitLabel?: string): string {
  if (value === undefined) {
    return "Not entered";
  }

  return `${formatWhole(value)}${unitLabel ? ` ${unitLabel}` : ""}`;
}

function buildDailyTargetPlans({
  dailyGoals,
  todayRow,
}: {
  dailyGoals: readonly DailyActivityGoal[];
  todayRow: ActivityOfficialRow | undefined;
}): readonly DailyTargetPlan[] {
  return dailyTargetConfig.map((config) => {
    const goal = dailyGoals.find((dailyGoal) => dailyGoal.metric === config.metric);

    return {
      ...config,
      currentValue: todayRow?.values[config.field],
      targetValue: goal?.targetValue,
    };
  });
}

function getMonthRows(progressModel: PersonalProgressModel): readonly ActivityOfficialRow[] {
  return progressModel.monthRollup?.rows ?? [];
}

function getPaceLabel(progress: GoalProgressResult): string {
  if (progress.kind === "protected") {
    return progress.label;
  }

  if (progress.value.gapOrSurplus > 0.4) {
    return "Ahead of pace";
  }

  if (progress.value.gapOrSurplus < -0.4) {
    return "Behind pace";
  }

  return "On pace";
}

function getPaceTone(progress: GoalProgressResult): Tone {
  if (progress.kind === "protected") {
    return progress.reason === "NO_DATA" ? "action" : "caution";
  }

  return progress.value.gapOrSurplus < -0.4 ? "caution" : "healthy";
}

function getPlanningLabel(targetValue: number | undefined): string {
  return targetValue === undefined ? "No private target" : `${formatWhole(targetValue)} SAI`;
}

function getDailyRemaining(plan: DailyTargetPlan): string {
  if (plan.targetValue === undefined) {
    return "No daily target";
  }

  const current = plan.currentValue ?? 0;
  const remaining = Math.max(plan.targetValue - current, 0);

  return remaining === 0 ? "Met" : `${formatWhole(remaining)} left`;
}

function getPyramidLayerState({
  activityUnavailable,
  plan,
}: {
  activityUnavailable: boolean;
  plan: DailyTargetPlan;
}): PyramidLayerState {
  if (activityUnavailable || plan.targetValue === undefined || plan.targetValue <= 0) {
    return "protected";
  }

  if (plan.currentValue === undefined || plan.currentValue <= 0) {
    return "empty";
  }

  return plan.currentValue >= plan.targetValue ? "complete" : "in-progress";
}

function getLayerStatusLabel(state: PyramidLayerState): string {
  if (state === "complete") {
    return "Complete";
  }

  if (state === "in-progress") {
    return "In progress";
  }

  if (state === "protected") {
    return "Protected";
  }

  return "Empty";
}

function getLayerValueLabel({
  activityUnavailable,
  plan,
  state,
}: {
  activityUnavailable: boolean;
  plan: DailyTargetPlan;
  state: PyramidLayerState;
}): string {
  if (activityUnavailable) {
    return getLayerStatusLabel(state);
  }

  if (plan.targetValue === undefined || plan.targetValue <= 0) {
    return "No target";
  }

  return `${formatDailyValue(plan.currentValue, plan.unitLabel)} / ${formatWhole(plan.targetValue)}${
    plan.unitLabel ? ` ${plan.unitLabel}` : ""
  }`;
}

function getPlanByMetric(
  dailyPlans: readonly DailyTargetPlan[],
  metric: DailyTargetMetric,
): DailyTargetPlan | undefined {
  return dailyPlans.find((plan) => plan.metric === metric);
}

function getPolylineLength(points: readonly MountainPoint[]): number {
  return points.reduce((total, point, index) => {
    const next = points[index + 1];

    if (!next) {
      return total;
    }

    return total + Math.hypot(next.x - point.x, next.y - point.y);
  }, 0);
}

function getMountainMarkerPosition(progressPercent: number): MountainPoint {
  const boundedProgress = Math.min(1, Math.max(0, progressPercent));
  const routeLength = getPolylineLength(mountainRoutePoints);
  let remainingDistance = routeLength * boundedProgress;

  for (let index = 0; index < mountainRoutePoints.length - 1; index += 1) {
    const start = mountainRoutePoints[index];
    const end = mountainRoutePoints[index + 1];

    if (!start || !end) {
      continue;
    }

    const segmentLength = Math.hypot(end.x - start.x, end.y - start.y);

    if (remainingDistance <= segmentLength) {
      const segmentProgress = segmentLength === 0 ? 0 : remainingDistance / segmentLength;

      return {
        x: start.x + (end.x - start.x) * segmentProgress,
        y: start.y + (end.y - start.y) * segmentProgress,
      };
    }

    remainingDistance -= segmentLength;
  }

  return mountainRoutePoints[mountainRoutePoints.length - 1] ?? { x: 628, y: 74 };
}

function getStorageStateLabel(storageKind: StorageKind): string {
  if (storageKind === "checking") {
    return "Checking";
  }

  if (storageKind === "protected") {
    return "Unavailable";
  }

  return "Available";
}

function getActivityStateTitle(storageKind: StorageKind): string {
  if (storageKind === "checking") {
    return "Checking Activity data";
  }

  if (storageKind === "protected") {
    return "Activity data unavailable";
  }

  return "Activity data available";
}

function formatRowDateLabel(dateValue: string): string {
  const [, month, day] = dateValue.split("-");

  return month && day ? `${Number(month)}/${Number(day)}` : dateValue;
}

function buildTrendPoints(monthRows: readonly ActivityOfficialRow[]) {
  const rows = [...monthRows].sort((left, right) => left.date.localeCompare(right.date));
  const width = 520;
  const height = 190;
  const paddingX = 24;
  const paddingTop = 24;
  const paddingBottom = 34;
  const values = rows.map((row) => row.values.soldAllstateItems);
  const maxValue = Math.max(1, ...values);
  const usableWidth = width - paddingX * 2;
  const usableHeight = height - paddingTop - paddingBottom;

  return {
    height,
    maxValue,
    points: rows.map((row, index) => {
      const x =
        rows.length === 1
          ? width / 2
          : paddingX + (index / (rows.length - 1)) * usableWidth;
      const y = paddingTop + usableHeight - (row.values.soldAllstateItems / maxValue) * usableHeight;

      return {
        date: row.date,
        label: formatRowDateLabel(row.date),
        value: row.values.soldAllstateItems,
        x,
        y,
      };
    }),
    width,
  };
}

function getFocus({
  dailyPlans,
  goalProgress,
  pyramidProgress,
  storageDetail,
  storageKind,
  todayRow,
}: {
  dailyPlans: readonly DailyTargetPlan[];
  goalProgress: GoalProgressResult;
  pyramidProgress: PyramidProgressResult;
  storageDetail: string;
  storageKind: StorageKind;
  todayRow: ActivityOfficialRow | undefined;
}): { title: string; detail: string; tone: Tone } {
  if (storageKind !== "available") {
    return {
      title: getActivityStateTitle(storageKind),
      detail: storageDetail,
      tone: storageKind === "protected" ? "action" : "neutral",
    };
  }

  if (!todayRow) {
    return {
      title: "Enter today's Activity",
      detail: "No current-day Activity row is saved yet. Start there so Home can show a real daily read.",
      tone: "action",
    };
  }

  const firstOpenPlan = dailyPlans.find((plan) => {
    if (plan.targetValue === undefined) {
      return false;
    }

    return (plan.currentValue ?? 0) < plan.targetValue;
  });

  if (goalProgress.kind === "computed" && goalProgress.value.gapOrSurplus < -0.4) {
    return {
      title: "Push SAI pace",
      detail: `${formatDecimal(Math.abs(goalProgress.value.gapOrSurplus))} SAI behind expected pace. Work the closest remaining daily lane next.`,
      tone: "caution",
    };
  }

  if (firstOpenPlan) {
    return {
      title: `Close ${firstOpenPlan.label}`,
      detail: `${getDailyRemaining(firstOpenPlan)} against today's supported daily goal.`,
      tone: "action",
    };
  }

  if (pyramidProgress.kind === "computed" && pyramidProgress.value.hit) {
    return {
      title: "Protect the pace",
      detail: "Pyramid context is positive. Use the next block to add SAI or keep quote flow warm.",
      tone: "healthy",
    };
  }

  return {
    title: "Keep quote flow moving",
    detail: "Today has Activity entered. Use the next push to convert conversations into quotes and policies.",
    tone: "neutral",
  };
}

function CommandHeader({
  goalProgress,
  monthRows,
  storageKind,
  teamName,
  todayRow,
}: {
  goalProgress: GoalProgressResult;
  monthRows: readonly ActivityOfficialRow[];
  storageKind: StorageKind;
  teamName: string | undefined;
  todayRow: ActivityOfficialRow | undefined;
}) {
  const paceTone = getPaceTone(goalProgress);
  const activityStatusLabel =
    storageKind !== "available"
      ? getActivityStateTitle(storageKind)
      : todayRow
        ? "Activity entered"
        : "Needs Activity row";
  const monthRowsLabel =
    storageKind !== "available"
      ? `Month data ${getStorageStateLabel(storageKind).toLowerCase()}`
      : monthRows.length > 0
        ? `${monthRows.length} month row${monthRows.length === 1 ? "" : "s"}`
        : "No month rows";

  return (
    <section className="home-command-header" aria-label="Home command status">
      <div>
        <span className="home-section-kicker">Daily Command Status</span>
        <h2>{currentRep?.displayName ?? "Current rep"}</h2>
        <p>
          {teamName ? `${teamName}. ` : ""}
          Personal Activity, goals, and focus signals for today&apos;s operating rhythm.
        </p>
      </div>
      <div className="home-status-strip" aria-label="Current operating states">
        <span className={`home-status-pill home-status-pill--${paceTone}`}>
          {getPaceLabel(goalProgress)}
        </span>
        <span
          className={`home-status-pill home-status-pill--${
            storageKind === "available" && todayRow ? "healthy" : "action"
          }`}
        >
          {activityStatusLabel}
        </span>
        <span
          className={`home-status-pill home-status-pill--${
            storageKind === "available" && monthRows.length > 0 ? "neutral" : "action"
          }`}
        >
          {monthRowsLabel}
        </span>
      </div>
    </section>
  );
}

function MetricTile({
  className,
  label,
  note,
  tone = "neutral",
  value,
}: {
  className?: string;
  label: string;
  note?: string;
  tone?: Tone;
  value: string;
}) {
  return (
    <div className={`home-metric-tile home-metric-tile--${tone}${className ? ` ${className}` : ""}`}>
      <dt>{label}</dt>
      <dd>{value}</dd>
      {note ? <span>{note}</span> : null}
    </div>
  );
}

function MonthlySnapshotStrip({
  goalProgress,
  storageDetail,
  storageKind,
}: {
  goalProgress: GoalProgressResult;
  storageDetail: string;
  storageKind: StorageKind;
}) {
  if (storageKind !== "available" || goalProgress.kind === "protected") {
    const title =
      storageKind === "available" && goalProgress.kind === "protected"
        ? goalProgress.label
        : getActivityStateTitle(storageKind);
    const detail =
      storageKind === "available" && goalProgress.kind === "protected"
        ? goalProgress.detail
        : storageDetail;

    return (
      <section className="home-monthly-strip home-monthly-strip--protected" aria-label="Monthly snapshot">
        <div className="home-monthly-strip__intro">
          <span className="home-section-kicker">Monthly Snapshot</span>
          <h2>{title}</h2>
          <p>{detail}</p>
        </div>
        <dl className="home-monthly-strip__metrics">
          <MetricTile label="Current SAI" tone="action" value="Unavailable" />
          <MetricTile label="Target" tone="neutral" value="Protected" />
          <MetricTile label="Needed / Day" tone="action" value="Not computable" />
          <MetricTile label="Projected Finish" tone="action" value="Not computable" />
        </dl>
        <Link className="home-button-link" href="/activity">
          Enter Activity
        </Link>
      </section>
    );
  }

  const progress = goalProgress.value;
  const percentToGoal = progress.percentToGoal ?? 0;
  const paceTone = getPaceTone(goalProgress);
  const boundedPercent = Math.min(100, Math.max(0, percentToGoal * 100));

  return (
    <section className={`home-monthly-strip home-monthly-strip--${paceTone}`} aria-label="Monthly snapshot">
      <div className="home-monthly-strip__intro">
        <span className="home-section-kicker">Monthly Snapshot</span>
        <h2>{getPaceLabel(goalProgress)}</h2>
        <p>{progress.workdays.limitation}</p>
      </div>
      <div
        aria-label="Monthly SAI progress"
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={boundedPercent}
        className="home-pace-ring"
        role="progressbar"
        style={{
          background: `conic-gradient(#1e78d6 ${boundedPercent}%, #dce8f2 0)`,
        }}
      >
        <span>{formatPercent(percentToGoal)}</span>
      </div>
      <dl className="home-monthly-strip__metrics">
        <MetricTile label="Current SAI" tone="healthy" value={formatWhole(progress.actual)} />
        <MetricTile label="Target" value={formatWhole(progress.target)} />
        <MetricTile label="Needed / Day" tone={progress.remaining > 0 ? "action" : "healthy"} value={formatDecimal(progress.neededPerRemainingWorkday)} />
        <MetricTile label="Projected Finish" value={formatDecimal(progress.projectedFinish)} />
      </dl>
    </section>
  );
}

function MountainHeroScene({
  focus,
  goalProgress,
  storageDetail,
  storageKind,
}: {
  focus: ReturnType<typeof getFocus>;
  goalProgress: GoalProgressResult;
  storageDetail: string;
  storageKind: StorageKind;
}) {
  const routeProgress =
    storageKind === "available" &&
    goalProgress.kind === "computed" &&
    typeof goalProgress.value.percentToGoal === "number" &&
    Number.isFinite(goalProgress.value.percentToGoal)
      ? {
          actual: goalProgress.value.actual,
          percentToGoal: goalProgress.value.percentToGoal,
          target: goalProgress.value.target,
        }
      : undefined;
  const routePoints = mountainRoutePoints.map((point) => `${point.x},${point.y}`).join(" ");
  const routeLength = getPolylineLength(mountainRoutePoints);
  const boundedRoutePercent = routeProgress ? Math.min(1, Math.max(0, routeProgress.percentToGoal)) : 0;
  const markerPosition = routeProgress
    ? getMountainMarkerPosition(boundedRoutePercent)
    : undefined;
  const heroTone = routeProgress ? getPaceTone(goalProgress) : "action";
  const title = routeProgress
    ? `${formatPercent(routeProgress.percentToGoal)} to monthly SAI goal`
    : storageKind === "available" && goalProgress.kind === "protected"
      ? goalProgress.label
      : getActivityStateTitle(storageKind);
  const detail = routeProgress
    ? `${formatWhole(routeProgress.actual)} SAI logged against ${formatWhole(routeProgress.target)}. ${focus.detail}`
    : storageKind === "available" && goalProgress.kind === "protected"
      ? goalProgress.detail
      : storageDetail;
  const routeProgressLength = routeLength * boundedRoutePercent;

  return (
    <section className={`home-mountain-hero home-mountain-hero--${heroTone}`} aria-label="Monthly SAI route scene">
      <div className="home-mountain-hero__copy">
        <span className="home-section-kicker">Mountain Route</span>
        <h2>{title}</h2>
        <p>{detail}</p>
        <div className="home-mountain-hero__actions">
          <Link className="home-button-link" href="/activity">
            Open Activity
          </Link>
          <Link className="home-button-link home-button-link--secondary" href="/goals">
            Review Goals
          </Link>
        </div>
      </div>
      <div className="home-mountain-scene" aria-hidden="true">
        <svg viewBox="0 0 680 310">
          <defs>
            <linearGradient id="home-mountain-sky" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#65c5e8" />
              <stop offset="48%" stopColor="#2379bf" />
              <stop offset="100%" stopColor="#123966" />
            </linearGradient>
            <linearGradient id="home-mountain-slope" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#a7e2d0" />
              <stop offset="58%" stopColor="#287c7c" />
              <stop offset="100%" stopColor="#17486c" />
            </linearGradient>
            <linearGradient id="home-mountain-route" x1="0" x2="1">
              <stop offset="0%" stopColor="#f4c75d" />
              <stop offset="100%" stopColor="#55d09f" />
            </linearGradient>
          </defs>
          <rect className="home-mountain-scene__sky" height="310" rx="8" width="680" />
          <circle className="home-mountain-scene__sun" cx="118" cy="78" r="42" />
          <path className="home-mountain-scene__ridge home-mountain-scene__ridge--back" d="M0 224 L102 132 L158 174 L256 92 L346 176 L456 80 L680 214 L680 310 L0 310 Z" />
          <path className="home-mountain-scene__snow" d="M456 80 L421 124 L454 112 L482 134 Z" />
          <path className="home-mountain-scene__ridge" d="M0 252 L86 178 L158 218 L250 146 L338 222 L444 132 L548 212 L680 150 L680 310 L0 310 Z" />
          <polyline className="home-mountain-route home-mountain-route--base" points={routePoints} />
          {routeProgress ? (
            <polyline
              className="home-mountain-route home-mountain-route--progress"
              points={routePoints}
              style={{ strokeDasharray: `${routeProgressLength} ${routeLength}` }}
            />
          ) : null}
          {mountainRoutePoints.map((point, index) => (
            <circle
              className={`home-mountain-checkpoint${
                routeProgress && index / (mountainRoutePoints.length - 1) <= boundedRoutePercent
                  ? " home-mountain-checkpoint--reached"
                  : ""
              }`}
              cx={point.x}
              cy={point.y}
              key={`${point.x}-${point.y}`}
              r={index === mountainRoutePoints.length - 1 ? 8 : 6}
            />
          ))}
          <path className="home-mountain-flag-pole" d="M628 74 L628 37" />
          <path className="home-mountain-flag" d="M628 39 L672 50 L628 62 Z" />
          {markerPosition ? (
            <g className="home-mountain-marker" transform={`translate(${markerPosition.x} ${markerPosition.y})`}>
              <circle r="14" />
              <circle r="5" />
            </g>
          ) : (
            <g className="home-mountain-marker home-mountain-marker--protected" transform="translate(76 246)">
              <circle r="14" />
              <path d="M-5 0 L5 0 M0 -5 L0 5" />
            </g>
          )}
        </svg>
      </div>
    </section>
  );
}

function PyramidSvgVisual({
  activityUnavailable,
  dailyPlans,
}: {
  activityUnavailable: boolean;
  dailyPlans: readonly DailyTargetPlan[];
}) {
  const layers = pyramidSvgLayers
    .map((layout) => {
      const plan = getPlanByMetric(dailyPlans, layout.metric);

      if (!plan) {
        return undefined;
      }

      const state = getPyramidLayerState({ activityUnavailable, plan });

      return {
        ...layout,
        plan,
        state,
        valueLabel: getLayerValueLabel({ activityUnavailable, plan, state }),
      };
    })
    .filter((layer): layer is NonNullable<typeof layer> => layer !== undefined);

  return (
    <div className="home-pyramid-live">
      <div className="home-pyramid-visual" role="img" aria-label="Live daily pyramid progress">
        <svg className="home-pyramid-svg" viewBox="0 0 360 284">
          <defs>
            <linearGradient id="home-pyramid-progress" x1="0" x2="1">
              <stop offset="0%" stopColor="#1e78d6" />
              <stop offset="100%" stopColor="#42b6d7" />
            </linearGradient>
            <linearGradient id="home-pyramid-complete" x1="0" x2="1">
              <stop offset="0%" stopColor="#18956c" />
              <stop offset="100%" stopColor="#61c99a" />
            </linearGradient>
          </defs>
          {layers.map((layer) => (
            <g
              className={`home-pyramid-svg__layer home-pyramid-svg__layer--${layer.state}`}
              key={layer.metric}
            >
              <polygon points={layer.points} />
              <text className="home-pyramid-svg__label" textAnchor="middle" x={layer.labelX} y={layer.labelY}>
                {layer.plan.label}
              </text>
              <text className="home-pyramid-svg__value" textAnchor="middle" x={layer.valueX} y={layer.valueY}>
                {activityUnavailable ? getLayerStatusLabel(layer.state) : formatDailyValue(layer.plan.currentValue, layer.plan.unitLabel)}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <dl className="home-pyramid-live-values">
        {layers.map((layer) => (
          <div
            className={`home-pyramid-live-values__row home-pyramid-live-values__row--${layer.state}`}
            key={layer.metric}
          >
            <dt>
              {layer.plan.label}
              <span>{getLayerStatusLabel(layer.state)}</span>
            </dt>
            <dd>{layer.valueLabel}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function PyramidVisualCard({
  dailyPlans,
  focus,
  pyramidProgress,
  storageDetail,
  storageKind,
  todayRow,
}: {
  dailyPlans: readonly DailyTargetPlan[];
  focus: ReturnType<typeof getFocus>;
  pyramidProgress: PyramidProgressResult;
  storageDetail: string;
  storageKind: StorageKind;
  todayRow: ActivityOfficialRow | undefined;
}) {
  const dailySai = todayRow?.values.soldAllstateItems;
  const activityUnavailable = storageKind !== "available";
  const unavailableValue = getStorageStateLabel(storageKind);
  const layerStates = dailyPlans.map((plan) =>
    getPyramidLayerState({
      activityUnavailable,
      plan,
    }),
  );
  const allLayersComplete =
    layerStates.length > 0 && layerStates.every((state) => state === "complete");
  const cardTone =
    activityUnavailable
      ? storageKind === "protected"
        ? "action"
        : "neutral"
      : pyramidProgress.kind === "computed" && pyramidProgress.value.hit
      ? "healthy"
      : pyramidProgress.kind === "protected"
        ? "action"
        : focus.tone;

  return (
    <article className={`home-command-card home-command-card--feature home-command-card--${cardTone}`}>
      <div className="home-card-heading">
        <div>
          <span className="home-section-kicker">Today&apos;s Pyramid</span>
          <h2>
            {activityUnavailable
              ? getActivityStateTitle(storageKind)
              : pyramidProgress.kind === "computed"
              ? allLayersComplete
                ? "All pyramid layers complete"
                : pyramidProgress.value.hit
                  ? "Pyramid lane hit"
                  : "Pyramid lanes open"
              : pyramidProgress.label}
          </h2>
          <p>
            {activityUnavailable
              ? storageDetail
              : pyramidProgress.kind === "computed"
              ? allLayersComplete
                ? "All four visual layers are complete. Official pyramid hit status still means at least one supported daily goal was met."
                : "Daily goal context is personal display only and stays separate from scoring, payout, and task assignment."
              : pyramidProgress.detail}
          </p>
        </div>
      </div>
      <PyramidSvgVisual activityUnavailable={activityUnavailable} dailyPlans={dailyPlans} />
      <dl className="home-metric-grid home-metric-grid--pyramid">
        {dailyPlans.map((plan) => {
          const state = getPyramidLayerState({ activityUnavailable, plan });

          return (
            <MetricTile
              key={plan.metric}
              label={plan.label}
              note={activityUnavailable || state === "protected" ? getLayerStatusLabel(state) : getDailyRemaining(plan)}
              tone={
                state === "complete"
                  ? "healthy"
                  : state === "in-progress" || todayRow
                    ? "action"
                    : state === "protected"
                      ? "secondary"
                      : "neutral"
              }
              value={activityUnavailable ? unavailableValue : formatDailyValue(plan.currentValue, plan.unitLabel)}
            />
          );
        })}
        <MetricTile
          label="Daily SAI"
          tone={dailySai && dailySai > 0 ? "healthy" : todayRow ? "action" : "neutral"}
          value={activityUnavailable ? unavailableValue : formatDailyValue(dailySai)}
        />
        <MetricTile
          label="Pyramid Context"
          note={
            activityUnavailable
              ? storageDetail
              : pyramidProgress.kind === "computed"
                ? "Personal preview only"
                : pyramidProgress.detail
          }
          tone={
            activityUnavailable
              ? storageKind === "protected"
                ? "action"
                : "neutral"
              : pyramidProgress.kind === "computed" && pyramidProgress.value.hit
              ? "healthy"
              : pyramidProgress.kind === "protected"
                ? "action"
                : "neutral"
          }
          value={
            activityUnavailable
              ? unavailableValue
              : pyramidProgress.kind === "computed"
              ? pyramidProgress.value.hit
                ? "Hit"
                : "Open"
              : pyramidProgress.label
          }
        />
      </dl>
      <div className={`home-focus-callout home-focus-callout--${focus.tone}`}>
        <span>Focus cue</span>
        <strong>{focus.title}</strong>
      </div>
    </article>
  );
}

function SaiTrendCard({
  goalProgress,
  monthRows,
  storageDetail,
  storageKind,
}: {
  goalProgress: GoalProgressResult;
  monthRows: readonly ActivityOfficialRow[];
  storageDetail: string;
  storageKind: StorageKind;
}) {
  const chart = buildTrendPoints(monthRows);
  const polyline = chart.points.map((point) => `${point.x},${point.y}`).join(" ");
  const hasRows = storageKind === "available" && chart.points.length > 0;
  const targetValue = goalProgress.kind === "computed" ? goalProgress.value.target : undefined;
  const emptyTitle =
    storageKind === "available" ? "No trend available" : getActivityStateTitle(storageKind);
  const emptyDetail =
    storageKind === "available"
      ? "Trend stays unavailable until current-month Activity rows exist. Missing state is not zero."
      : storageDetail;

  return (
    <article className="home-command-card home-command-card--feature home-command-card--trend">
      <div className="home-card-heading home-card-heading--row">
        <div>
          <span className="home-section-kicker">Daily SAI Trend</span>
          <h2>{hasRows ? "Current-month actuals" : emptyTitle}</h2>
          <p>
            {hasRows
              ? "Each plotted point is a saved current-month Activity row for the current rep."
              : emptyDetail}
          </p>
        </div>
        {targetValue !== undefined ? <span className="home-preview-pill">{formatWhole(targetValue)} target</span> : null}
      </div>
      <div className={`home-trend-chart${hasRows ? "" : " home-trend-chart--empty"}`}>
        {hasRows ? (
          <svg aria-label="Current month daily SAI trend" role="img" viewBox={`0 0 ${chart.width} ${chart.height}`}>
            <line className="home-trend-gridline" x1="24" x2="496" y1="156" y2="156" />
            <line className="home-trend-gridline" x1="24" x2="496" y1="90" y2="90" />
            {chart.points.length > 1 ? <polyline className="home-trend-line" points={polyline} /> : null}
            {chart.points.map((point) => (
              <g key={point.date}>
                <circle className="home-trend-point" cx={point.x} cy={point.y} r="6" />
                <text className="home-trend-value" x={point.x} y={point.y - 12}>
                  {formatWhole(point.value)}
                </text>
              </g>
            ))}
            {chart.points.length > 0 ? (
              <>
                <text className="home-trend-axis" x="24" y="182">
                  {chart.points[0]?.label}
                </text>
                <text className="home-trend-axis" textAnchor="end" x="496" y="182">
                  {chart.points[chart.points.length - 1]?.label}
                </text>
              </>
            ) : null}
          </svg>
        ) : (
          <div>
            <strong>{storageKind === "available" ? "Activity rows needed" : getStorageStateLabel(storageKind)}</strong>
            <span>{storageKind === "available" ? "Open Activity to enter current-month rows." : "Home is preserving this as unavailable, not zero."}</span>
          </div>
        )}
      </div>
    </article>
  );
}

function ActivityStatusCard({
  monthRows,
  storageDetail,
  storageKind,
  todayRow,
}: {
  monthRows: readonly ActivityOfficialRow[];
  storageDetail: string;
  storageKind: StorageKind;
  todayRow: ActivityOfficialRow | undefined;
}) {
  const isStorageAvailable = storageKind === "available";
  const title = !isStorageAvailable
    ? getActivityStateTitle(storageKind)
    : todayRow
      ? "Today is entered"
      : "Needs today's row";

  return (
    <article className={`home-mini-card home-mini-card--${storageKind === "protected" ? "action" : todayRow ? "healthy" : "caution"}`}>
      <div>
        <span className="home-section-kicker">Activity Status</span>
        <h3>{title}</h3>
      </div>
      <p>{storageDetail}</p>
      <dl className="home-mini-details">
        <MetricTile
          label="Today"
          tone={isStorageAvailable && todayRow ? "healthy" : "action"}
          value={
            !isStorageAvailable
              ? getStorageStateLabel(storageKind)
              : todayRow
                ? "Entered"
                : "Needs row"
          }
        />
        <MetricTile
          label="Month Rows"
          tone={!isStorageAvailable ? "action" : "neutral"}
          value={isStorageAvailable ? formatWhole(monthRows.length) : getStorageStateLabel(storageKind)}
        />
      </dl>
      <Link className="home-text-link" href="/activity">
        Open Activity
      </Link>
    </article>
  );
}

function StatsSnapshotCard({
  monthRollup,
  storageKind,
}: {
  monthRollup: PeriodMetricRollup | undefined;
  storageKind: StorageKind;
}) {
  const totals = monthRollup?.totals.kind === "computed" ? monthRollup.totals.value : undefined;
  const protectedValue = storageKind === "available" ? "No data" : getStorageStateLabel(storageKind);

  return (
    <article className="home-mini-card home-mini-card--neutral">
      <div>
        <span className="home-section-kicker">Stats Snapshot</span>
        <h3>
          {totals
            ? "Month-to-date lanes"
            : storageKind === "available"
              ? "No current-month rows"
              : getActivityStateTitle(storageKind)}
        </h3>
      </div>
      <dl className="home-mini-details">
        <MetricTile label="SAI" value={totals ? formatWhole(totals.soldAllstateItems) : protectedValue} />
        <MetricTile label="Calls" value={totals ? formatWhole(totals.calls) : protectedValue} />
        <MetricTile label="Quotes" value={totals ? formatWhole(totals.policyQuotes) : protectedValue} />
        <MetricTile label="Households" value={totals ? formatWhole(totals.totalHouseholdsSold) : protectedValue} />
      </dl>
      <Link className="home-text-link" href="/rep-stats">
        Open Stats
      </Link>
    </article>
  );
}

function GoalsSnapshotCard({
  planningProgress,
  targetValue,
}: {
  planningProgress: GoalProgressResult;
  targetValue: number | undefined;
}) {
  const planningTone =
    planningProgress.kind === "computed" && planningProgress.value.gapOrSurplus >= 0
      ? "healthy"
      : planningProgress.kind === "protected"
        ? "action"
        : "caution";

  return (
    <article className="home-mini-card home-mini-card--secondary">
      <div>
        <span className="home-section-kicker">Goals Snapshot</span>
        <h3>{getPlanningLabel(targetValue)}</h3>
      </div>
      <dl className="home-mini-details">
        <MetricTile
          label="Private Gap"
          tone={planningTone}
          value={
            planningProgress.kind === "computed"
              ? formatSigned(planningProgress.value.gapOrSurplus, " SAI")
              : planningProgress.label
          }
        />
        <MetricTile
          label="Needed / Workday"
          value={
            planningProgress.kind === "computed"
              ? formatDecimal(planningProgress.value.neededPerRemainingWorkday)
              : "Not computable"
          }
        />
      </dl>
      <Link className="home-text-link" href="/goals">
        Review Goals
      </Link>
    </article>
  );
}

function LeaderboardSnapshotCard({ focus }: { focus: ReturnType<typeof getFocus> }) {
  const { competition, currentRepStanding, podiumRows } = getActiveCompetitionStandingsModel();

  return (
    <article className="home-mini-card home-mini-card--secondary">
      <div className="home-card-heading--row">
        <div>
          <span className="home-section-kicker">Leaderboard Snapshot</span>
          <h3>{competition.name}</h3>
        </div>
        <span className="home-preview-pill">Preview</span>
      </div>
      <ol className="home-compact-leaderboard">
        {podiumRows.slice(0, 3).map((standing) => (
          <li key={standing.rep.id}>
            <strong>{standing.row.rankLabel}</strong>
            <span>{standing.rep.displayName}</span>
            <em>{standing.row.displayValue}</em>
          </li>
        ))}
      </ol>
      <p>
        Your place: {currentRepStanding?.row.rankLabel ?? "Unavailable"}. Not official and not used for focus.
      </p>
      <span className={`home-status-pill home-status-pill--${focus.tone}`}>Focus remains personal</span>
      <Link className="home-text-link" href="/leaderboard">
        Open Leaderboard
      </Link>
    </article>
  );
}

export function HomeActivityRepositoryStatus() {
  const now = useMemo(() => new Date(), []);
  const todayDate = getTodayDateValue(now);
  const { durableStorageStatus, listActivityRowsForRep } = useActivityRepository();
  const { periodKey, targetValue } = usePrivatePlanningSession();
  const currentRepId = currentRep?.id;
  const rows = useMemo(
    () => (currentRepId ? listActivityRowsForRep(currentRepId) : []),
    [currentRepId, listActivityRowsForRep],
  );
  const progressModel = useMemo(
    () =>
      buildPersonalProgressModel({
        dailyGoals: setupData.dailyActivityGoals,
        goal: currentRepOfficialGoal,
        now,
        repId: currentRepId,
        rows,
      }),
    [currentRepId, now, rows],
  );
  const todayRow = rows.find((row) => row.date === todayDate);
  const dailyPlans = buildDailyTargetPlans({
    dailyGoals: setupData.dailyActivityGoals,
    todayRow,
  });
  const monthRows = getMonthRows(progressModel);
  const privatePlanningProgress = resolveSaiPlanningTargetProgress({
    monthPeriod: progressModel.monthRollup?.period,
    monthRows,
    now,
    periodKey,
    targetValue,
  });
  const focus = getFocus({
    dailyPlans,
    goalProgress: progressModel.goalProgress,
    pyramidProgress: progressModel.pyramidProgress,
    storageDetail: durableStorageStatus.detail,
    storageKind: durableStorageStatus.kind,
    todayRow,
  });
  const team = currentRep ? getTeamForRep(currentRep) : undefined;

  if (!currentRep) {
    return (
      <section className="august-section" aria-labelledby="home-computed-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Home computed display</p>
          <h2 id="home-computed-title">Unavailable Current Rep Context</h2>
          <p className="section-heading__summary">
            Home needs a current rep before personal progress can be shown.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="august-section home-rep-panel home-command-center"
      aria-label={`Home command center for ${currentRep.displayName}${team ? `, ${team.name}` : ""}`}
    >
      <MountainHeroScene
        focus={focus}
        goalProgress={progressModel.goalProgress}
        storageDetail={durableStorageStatus.detail}
        storageKind={durableStorageStatus.kind}
      />

      <CommandHeader
        goalProgress={progressModel.goalProgress}
        monthRows={monthRows}
        storageKind={durableStorageStatus.kind}
        teamName={team?.name}
        todayRow={todayRow}
      />

      <MonthlySnapshotStrip
        goalProgress={progressModel.goalProgress}
        storageDetail={durableStorageStatus.detail}
        storageKind={durableStorageStatus.kind}
      />

      <div className="home-feature-grid">
        <PyramidVisualCard
          dailyPlans={dailyPlans}
          focus={focus}
          pyramidProgress={progressModel.pyramidProgress}
          storageDetail={durableStorageStatus.detail}
          storageKind={durableStorageStatus.kind}
          todayRow={todayRow}
        />
        <SaiTrendCard
          goalProgress={progressModel.goalProgress}
          monthRows={monthRows}
          storageDetail={durableStorageStatus.detail}
          storageKind={durableStorageStatus.kind}
        />
      </div>

      <div className="home-secondary-grid">
        <ActivityStatusCard
          monthRows={monthRows}
          storageDetail={durableStorageStatus.detail}
          storageKind={durableStorageStatus.kind}
          todayRow={todayRow}
        />
        <StatsSnapshotCard
          monthRollup={progressModel.monthRollup}
          storageKind={durableStorageStatus.kind}
        />
        <GoalsSnapshotCard
          planningProgress={privatePlanningProgress}
          targetValue={targetValue}
        />
        <LeaderboardSnapshotCard focus={focus} />
      </div>
    </section>
  );
}
