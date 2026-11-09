"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useWorkingCalendar } from "../../working-calendar/use-working-calendar";
import {
  ProtectedActivityAccess,
  resolveAuthenticatedPersonalRepContext,
  useAuthSession,
} from "../../auth";
import { usePrivatePlanningSession } from "../goals/private-planning-session-state";
import { guardOwnOfficialGoalResult, OwnOfficialGoalReadNotice, useOwnOfficialGoal } from "../../official-goals";
import type { DailyActivityGoal } from "../mvp-setup/types";
import { buildHomeProgressModel, type HomeProgressModel } from "./home-projection";
import { useHomeProjectionClock } from "./use-home-projection-clock";
import { PyramidArtwork } from "./pyramid-artwork";
import { getPersonalValueLabel } from "../stats/activity-read-state";
import { projectionCalendarInputFromRead } from "../stats/projection-calendar";
import { getAgencyCalendarDate } from "./agency-calendar";
import { PRODUCTION_ACTIVITY_TRUTH_MODE } from "./production-activity-truth-client";
import { getDailyExecutionMetricPresentation } from "./daily-execution";
import { ActivityEntryClient } from "./activity-entry-client";
import { requestActivityDeparture } from "../../auth/activity-leave-request";
import { loadCompetitionLeaderboard } from "../../competition/leaderboard-api-client";
import { competitionWeekWindow } from "../../competition/periods";
import type { CompetitionLeaderboardSnapshot } from "../../competition/leaderboard-api";
import { formatRankedPoints } from "../../competition/format";
import type { WorkingCalendarSnapshot } from "../../working-calendar/types";
import type {
  GoalProgressResult,
  PyramidProgressResult,
} from "../stats/types";
import type { ActivityOfficialRow, ActivityRowValues } from "./types";
import {
  type ActivityRepositoryDurableStorageStatus,
  useActivityRepository,
} from "./activity-repository";

const wholeFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});
const oneDecimalFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  minimumFractionDigits: 0,
});

type DailyTargetMetric = Extract<
  DailyActivityGoal["metric"],
  "CALLS" | "TALK_TIME_MINUTES" | "POLICY_QUOTES" | "SOLD_POLICIES"
>;

type DailyTargetPlan = {
  currentValue: number | undefined;
  field: keyof ActivityRowValues;
  icon: ExecutionMetricIconKind;
  label: string;
  metric: DailyTargetMetric;
  targetValue: number | undefined;
  targetStatus?: string;
  unitLabel?: string;
};

type StorageKind = ActivityRepositoryDurableStorageStatus["kind"];
type ExecutionMetricIconKind = "phone" | "chat" | "clock" | "shield";

const noConfiguredDailyGoals: readonly DailyActivityGoal[] = [];

const dailyTargetConfig: readonly {
  field: keyof ActivityRowValues;
  icon: ExecutionMetricIconKind;
  label: string;
  metric: DailyTargetMetric;
  unitLabel?: string;
}[] = [
  { field: "calls", icon: "phone", label: "Calls", metric: "CALLS" },
  { field: "policyQuotes", icon: "chat", label: "Quotes", metric: "POLICY_QUOTES" },
  { field: "talkTimeMinutes", icon: "clock", label: "Talk Time", metric: "TALK_TIME_MINUTES", unitLabel: "min" },
  { field: "soldPolicies", icon: "shield", label: "Policies", metric: "SOLD_POLICIES" },
];

function formatWhole(value: number): string {
  return wholeFormatter.format(value);
}

function formatDecimal(value: number): string {
  return oneDecimalFormatter.format(value);
}

function buildDailyTargetPlans({
  dailyGoals,
  todayRow,
  targetStatus,
}: {
  dailyGoals: readonly DailyActivityGoal[];
  todayRow: ActivityOfficialRow | undefined;
  targetStatus?: string;
}): readonly DailyTargetPlan[] {
  return dailyTargetConfig.map((config) => {
    const goal = dailyGoals.find((dailyGoal) => dailyGoal.metric === config.metric);

    return {
      ...config,
      currentValue: todayRow?.values[config.field],
      targetValue: goal?.targetValue,
      targetStatus,
    };
  });
}

function getActivityStateTitle(storageKind: StorageKind): string {
  return storageKind === "checking" ? "Loading saved Activity" : storageKind === "protected" ? "Activity unavailable" : "Activity data available";
}

function formatRowDateLabel(dateValue: string): string {
  const [, month, day] = dateValue.split("-");

  return month && day ? `${Number(month)}/${Number(day)}` : dateValue;
}

export function buildTrendPoints(monthRows: readonly ActivityOfficialRow[]) {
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
  const [year, month] = (rows[0]?.date ?? "").split("-").map(Number);
  const daysInMonth = year && month ? new Date(year, month, 0).getDate() : 31;

  return {
    height,
    maxValue,
    points: rows.map((row) => {
      const calendarDay = Number(row.date.slice(8, 10));
      const x = paddingX + ((calendarDay - 1) / Math.max(1, daysInMonth - 1)) * usableWidth;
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

function ExecutionMetricIcon({ icon }: { icon: ExecutionMetricIconKind }) {
  const className = `home-execution-metric__icon home-execution-metric__icon--${icon}`;

  if (icon === "phone") {
    return (
      <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
        <path d="M7 4l3 5 -2 2c1.2 2.4 2.9 4.1 5.3 5.2l2 -2 4.7 3 -2 3c-6.8 -0.7 -12.3 -6.2 -13 -13z" />
        <path d="M8 13c1.4 1.7 3 3 5 3.9" />
      </svg>
    );
  }

  if (icon === "chat") {
    return (
      <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
        <path d="M5 5h14v10H9l-4 4v-14z" />
        <path d="M8 10h8" />
      </svg>
    );
  }

  if (icon === "clock") {
    return (
      <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v5l4 2" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
      <path d="M12 3l7 3v5c0 5 -3 8 -7 10 -4 -2 -7 -5 -7 -10V6z" />
      <path d="M8.5 12l2.3 2.3 4.8 -5" />
    </svg>
  );
}

export function ExecutionMetricsList({
  dailyPlans,
  storageKind,
}: {
  dailyPlans: readonly DailyTargetPlan[];
  storageKind: StorageKind;
}) {
  const rows = dailyPlans.map((plan) => {
    return {
      plan,
      ...getDailyExecutionMetricPresentation({
        activityReadState: { kind: storageKind },
        currentValue: plan.currentValue,
        targetValue: plan.targetValue,
        unitLabel: plan.unitLabel,
      }),
    };
  });

  return (
    <dl className="home-execution-metrics" aria-label="Daily execution metrics">
      {rows.map(({ plan, state, targetLabel, valueLabel }) => (
        <div className={`home-execution-metric home-execution-metric--${state}`} key={plan.metric}>
          <dt>
            <ExecutionMetricIcon icon={plan.icon} />
            <span>{plan.label}</span>
          </dt>
          <dd>
            <strong>{valueLabel}</strong>
            <small>{plan.targetStatus ?? targetLabel}</small>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function GoalsSnapshotCard({
  planningProgress,
  targetValue,
}: {
  planningProgress: GoalProgressResult;
  targetValue: number | undefined;
}) {
  const computed = planningProgress.kind === "computed" ? planningProgress.value : undefined;
  const percent = computed && targetValue && targetValue > 0 ? Math.min(100, Math.max(0, computed.actual / targetValue * 100)) : undefined;
  return <article className="home-v2-card home-v2-private">
    <span className="home-v2-kicker">Just for you</span>
    <h2>A little further.</h2>
    <p>Your private plan beyond the official goal.</p>
    {targetValue !== undefined ? <><div className="home-v2-private__target"><strong>{formatWhole(targetValue)}</strong><span>Allstate items this month</span></div>
      {computed ? <><div className="home-v2-private__counts"><span>{formatWhole(computed.actual)} saved</span><span>{formatWhole(computed.remaining)} to go</span></div>
        {percent !== undefined ? <div className="home-v2-track" role="progressbar" aria-label="Private planning target progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><span style={{ width: `${percent}%` }} /></div> : null}
        <p><strong>{computed.neededPerRemainingWorkday === undefined ? "No workdays remain" : formatDecimal(computed.neededPerRemainingWorkday)}</strong> items per remaining workday</p></>
        : <p>{getPersonalValueLabel(planningProgress)}</p>}</> : <p>No private target set.</p>}
    <Link href="/goals">Review your plan →</Link>
    <small>Only you can see this plan.</small>
  </article>;
}

function HomeMonthSummary({ progressModel, officialTarget, storageKind }: {
  progressModel: HomeProgressModel;
  officialTarget?: number;
  storageKind: StorageKind;
}) {
  const totals = progressModel.monthRollup?.totals;
  const saved = totals?.kind === "computed" ? totals.value : undefined;
  const goal = progressModel.goalProgress;
  const forecast = progressModel.homeProjection;
  const actualLabel = storageKind !== "available" ? "—"
    : saved ? formatWhole(saved.soldAllstateItems) : "Not entered";
  const householdLabel = saved && storageKind === "available" ? formatWhole(saved.totalHouseholdsSold) : "—";
  const neededLabel = goal.kind === "computed"
    ? goal.value.neededPerRemainingWorkday === undefined ? "No workdays remain" : formatDecimal(goal.value.neededPerRemainingWorkday)
    : "—";
  const forecastLabel = forecast.kind === "computed" ? formatWhole(forecast.value.wholeItems) : "—";
  const percent = goal.kind === "computed" && goal.value.percentToGoal !== undefined
    ? Math.min(100, Math.max(0, goal.value.percentToGoal * 100)) : undefined;
  const target = officialTarget ?? (goal.kind === "computed" ? goal.value.target : undefined);
  const targetLabel = target !== undefined ? `of ${formatWhole(target)} items` : undefined;
  const paceNotice = storageKind !== "available" ? "Saved Activity is unavailable."
    : goal.kind === "protected" && goal.reason === "NO_GOAL_CONFIGURED" ? "Official monthly goal not set."
    : goal.kind !== "computed" || forecast.kind !== "computed" ? "Monthly pace is unavailable." : undefined;
  const forecastContext = forecast.kind === "computed"
    ? `Through ${progressModel.homeProjectionWindow?.throughDate ?? "the completed period"}; ${forecast.value.workdays.elapsedWorkdays} elapsed weighted workdays. Final projected items rounded down.`
    : forecast.detail;
  const forecastVisibleContext = forecast.kind === "computed"
    ? `Through ${progressModel.homeProjectionWindow?.throughDate ? formatRowDateLabel(progressModel.homeProjectionWindow.throughDate) : "completed period"} · ${forecast.value.workdays.elapsedWorkdays} completed weighted workdays · rounded down`
    : undefined;
  return <section className="home-v2-month" aria-label="This month's progress">
    <div className="home-v2-month__primary">
      <span className="home-v2-kicker">Your month · Allstate items</span>
      <div className="home-v2-month__value"><strong>{actualLabel}</strong>{targetLabel ? <span>{targetLabel}</span> : null}{percent !== undefined ? <em>{formatWhole(percent)}%</em> : null}</div>
      {percent !== undefined ? <div className="home-v2-track" role="progressbar" aria-label="Monthly SAI goal progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><span style={{ width: `${percent}%` }} /></div> : null}
      <p className="home-v2-month__households">{saved && saved.totalHouseholdsSold > 0 ? <>You&apos;ve helped <strong>{householdLabel} households</strong> this month.</> : <>Households this month: <strong>{householdLabel}</strong></>}</p>
      {paceNotice ? <p className="home-v2-month__notice" role="status">{paceNotice}</p> : null}
    </div>
    <div className={`home-v2-month__metric${forecast.kind === "protected" ? " home-v2-month__metric--protected" : ""}`} title={forecastContext}><span>Projected finish</span><strong>{forecastLabel}{forecast.kind === "computed" ? <small> items</small> : null}</strong>{forecastVisibleContext ? <small>{forecastVisibleContext}</small> : null}</div>
    <div className={`home-v2-month__metric${goal.kind === "protected" ? " home-v2-month__metric--protected" : ""}`}><span>Needed per workday</span><strong>{neededLabel}{goal.kind === "computed" && goal.value.neededPerRemainingWorkday !== undefined ? <small> items</small> : null}</strong>{goal.kind === "computed" ? <small>{formatWhole(goal.value.remaining)} items remaining</small> : null}</div>
  </section>;
}

function HomePyramid({ dailyPlans, progress, storageKind, todayRow, todayKey, calendarStatus, calendarSnapshot, onOpenActivity }: {
  dailyPlans: readonly DailyTargetPlan[];
  progress: PyramidProgressResult;
  storageKind: StorageKind;
  todayRow: ActivityOfficialRow | undefined;
  todayKey?: string;
  calendarStatus?: string;
  calendarSnapshot?: WorkingCalendarSnapshot;
  onOpenActivity?: (opener: HTMLButtonElement) => void;
}) {
  const weekday = todayKey ? new Date(`${todayKey}T12:00:00Z`).getUTCDay() : 0;
  const calendarReady = calendarStatus === "ready" && calendarSnapshot?.today === todayKey;
  const holiday = calendarSnapshot?.holidays.some((item) => item.dateKey === todayKey);
  const outOfOffice = calendarSnapshot?.availability.some((item) => item.dateKey === todayKey && item.workingHours === 0);
  const eligible = calendarReady && weekday > 0 && weekday < 6 && !holiday && !outOfOffice;
  const earned = eligible && progress.kind === "computed" && progress.value.hit;
  const state = storageKind !== "available" ? getActivityStateTitle(storageKind)
    : !calendarReady ? calendarStatus === "loading" ? "Checking today's calendar" : "Today's eligibility unavailable"
    : !eligible ? "No Pyramid day today"
    : progress.kind === "protected" && progress.reason === "NO_GOAL_CONFIGURED" ? "Daily goals pending"
    : progress.kind === "protected" && progress.reason !== "NO_DATA" ? progress.label
    : earned ? "Pyramid earned today"
    : !todayRow ? "Ready to start" : "In progress";
  const detail = storageKind !== "available" ? "Your goals remain visible while Activity is unavailable."
    : !eligible ? "Pyramid days follow your eligible work calendar."
    : progress.kind === "protected" && progress.reason === "NO_GOAL_CONFIGURED"
      ? "Your four paths will appear when official goals are set." : "Any one goal earns today's Pyramid.";
  return <section className="home-v2-hero" aria-labelledby="home-v2-pyramid-title">
    <svg className="home-v2-hero__watermark" viewBox="0 0 900 700" aria-hidden="true"><path d="M450 20 900 700H0Z M450 125 810 670H90Z M450 230 720 640H180Z M450 335 630 610H270Z" /></svg>
    <div className="home-v2-hero__heading"><span className="home-v2-kicker">Today&apos;s Pyramid</span><h2 id="home-v2-pyramid-title">Four paths. One Pyramid.</h2><p>Your goals. Your way to earn today.</p></div>
    <div className="home-v2-hero__grid">
      <div className="home-v2-hero__art"><PyramidArtwork earned={earned} /><strong>{state}</strong><small>{detail}</small></div>
      <div className="home-v2-goals">{dailyPlans.map((plan) => {
        const current = todayRow ? plan.currentValue : undefined;
        const target = plan.targetValue;
        const ratio = target && current !== undefined ? Math.min(100, Math.max(0, current / target * 100)) : 0;
        const met = eligible && target !== undefined && current !== undefined && current >= target;
        return <div className="home-v2-goal" key={plan.metric}>
          <div><ExecutionMetricIcon icon={plan.icon} /><span>{plan.label}</span>{met ? <b>Goal met</b> : null}</div>
          <strong>{storageKind !== "available" ? "—" : current === undefined ? "—" : formatWhole(current)}{target !== undefined ? <small> / {formatWhole(target)}{plan.unitLabel ? ` ${plan.unitLabel}` : ""}</small> : null}</strong>
          <div className="home-v2-track" aria-hidden="true"><span style={{ width: `${ratio}%` }} /></div>
          {target !== undefined && storageKind === "available" ? <small>{current === undefined ? "Ready to start" : met ? "Goal met" : `${formatWhole(Math.max(target - current, 0))} to your goal`}</small> : null}
        </div>;
      })}</div>
    </div>
    <div className="home-v2-hero__action"><div><strong>{storageKind !== "available" ? "—" : todayRow ? formatWhole(todayRow.values.soldAllstateItems) : "—"}</strong> Allstate items today{storageKind === "available" ? <small>{todayRow ? "Saved Activity" : "No entry saved yet"}</small> : null}</div>{onOpenActivity ? <button onClick={(event) => onOpenActivity(event.currentTarget)} type="button">Update Activity <span aria-hidden="true">→</span></button> : <Link href="/activity?focus=today">Open Activity →</Link>}</div>
  </section>;
}

function HomeCompetitionOrWeek({ repId, actorUserId, actorAgencyId, progressModel, refreshKey }: {
  repId?: string; actorUserId?: string; actorAgencyId?: string; progressModel: HomeProgressModel; refreshKey: number;
}) {
  const [read, setRead] = useState<{ kind: "loading" } | { kind: "failed"; refreshKey: number } |
    { kind: "ready"; refreshKey: number; value: CompetitionLeaderboardSnapshot }>({ kind: "loading" });
  useEffect(() => {
    if (!repId || !actorUserId || !actorAgencyId) return;
    const controller = new AbortController();
    void loadCompetitionLeaderboard("current", undefined, controller.signal).then((value) => {
      if (!controller.signal.aborted) setRead(value.ownRepId === repId && value.userId === actorUserId && value.agencyId === actorAgencyId
        ? { kind: "ready", refreshKey, value } : { kind: "failed", refreshKey });
    }).catch(() => { if (!controller.signal.aborted) setRead({ kind: "failed", refreshKey }); });
    return () => controller.abort();
  }, [repId, actorUserId, actorAgencyId, refreshKey]);
  const currentRead = read.kind === "ready" && read.refreshKey === refreshKey && read.value.ownRepId === repId && read.value.userId === actorUserId && read.value.agencyId === actorAgencyId
    ? read : read.kind === "failed" && read.refreshKey === refreshKey ? read : { kind: "loading" as const };
  const contest = currentRead.kind === "ready" ? currentRead.value.current : null;
  if (currentRead.kind !== "ready") return <section className="home-v2-card home-v2-card--contest"><span className="home-v2-kicker">Competition</span><h2>{currentRead.kind === "loading" ? "Checking the current competition" : "Competition unavailable"}</h2>{currentRead.kind === "failed" ? <p>Refresh Home to try again.</p> : null}</section>;
  if (contest) {
    const board = contest.board;
    const week = competitionWeekWindow(currentRead.value.today);
    const isWeekly = contest.summary.startDate === week.startDate && contest.summary.endDate === week.endDate;
    const own = board.status === "COMPUTABLE" ? board.rows.find((row) => row.repId === repId) : undefined;
    const formatted = board.status === "COMPUTABLE" ? formatRankedPoints(board.rows) : {};
    return <section className="home-v2-card home-v2-card--contest"><div className="home-v2-card__top"><span className="home-v2-kicker">{isWeekly ? "This week's competition" : "Current competition"}</span><small>Live</small></div><h2>{contest.summary.name}</h2><p>{formatRowDateLabel(contest.summary.startDate)}–{formatRowDateLabel(contest.summary.endDate)}</p>
      {board.status === "COMPUTABLE" && board.hasAcceptedInputs ? <><div className="home-v2-contest-score"><div><strong>{own ? `#${own.rank}` : "—"}</strong><span>Your standing</span></div><div><strong>{own ? formatted[own.repId]?.text ?? "—" : "—"}</strong><span>Your points</span></div></div><ol>{board.rows.slice(0, 3).map((row) => <li className={row.repId === repId ? "home-v2-contest-row--own" : undefined} key={row.repId}><b>{row.rank}</b><span>{row.repId === repId ? "You" : row.displayName}</span><strong>{formatted[row.repId]?.text ?? "—"} pts</strong></li>)}</ol></> : <p>{board.status === "COMPUTABLE" ? "Scores will appear after accepted activity." : "Scores are unavailable while inputs are incomplete."}</p>}
      <Link href="/leaderboard">Full leaderboard →</Link></section>;
  }
  const week = progressModel.rollups.find((item) => item.period.kind === "week");
  const totals = week?.totals.kind === "computed" ? week.totals.value : undefined;
  return <section className="home-v2-card"><span className="home-v2-kicker">Your week so far</span><h2>Small actions. Real impact.</h2><p>{week?.period.rangeLabel ?? "This week"}</p>
    {totals ? <dl className="home-v2-week"><div><dt>Households</dt><dd>{formatWhole(totals.totalHouseholdsSold)}</dd></div><div><dt>Calls</dt><dd>{formatWhole(totals.calls)}</dd></div><div><dt>Quotes</dt><dd>{formatWhole(totals.policyQuotes)}</dd></div><div><dt>Policies</dt><dd>{formatWhole(totals.soldPolicies)}</dd></div></dl> : <p>{week?.totals.kind === "protected" ? week.totals.detail : "No saved Activity this week."}</p>}
    <Link href="/rep-stats">Explore your performance →</Link></section>;
}

function HomeRecognition({ progress, calendarStatus, calendarSnapshot, todayKey, hasGoals, todayRow }: {
  progress: PyramidProgressResult; calendarStatus?: string; calendarSnapshot?: WorkingCalendarSnapshot; todayKey?: string;
  hasGoals: boolean; todayRow?: ActivityOfficialRow;
}) {
  const weekday = todayKey ? new Date(`${todayKey}T12:00:00Z`).getUTCDay() : 0;
  const todayIsHoliday = calendarSnapshot?.holidays.some((day) => day.dateKey === todayKey);
  const todayIsOOO = calendarSnapshot?.availability.some((day) => day.dateKey === todayKey && day.workingHours === 0);
  const eligible = calendarStatus === "ready" && calendarSnapshot?.today === todayKey && weekday > 0 && weekday < 6 &&
    !todayIsHoliday && !todayIsOOO;
  if (!eligible || !hasGoals || progress.kind === "protected" && progress.reason !== "NO_DATA") return null;
  const earned = progress.kind === "computed" && progress.value.hit;
  return <section className="home-v2-card home-v2-card--recognition"><span className="home-v2-kicker">Your momentum</span><h2>Good work adds up.</h2>
    <p>{earned ? <><strong>Pyramid earned today.</strong> You reached at least one qualifying daily goal.</>
      : todayRow ? <>Today&apos;s Pyramid is in progress. Each path stands on its own.</>
        : <>Ready to start. Any one qualifying goal earns today&apos;s Pyramid.</>}</p>
  </section>;
}

function HomeActivityPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (open) requestAnimationFrame(() => document.querySelector<HTMLElement>(".home-v2-popup .activity-calendar-dialog input:not(:disabled)")?.focus({ preventScroll: true }));
  }, [open]);
  const requestClose = () => { if (requestActivityDeparture(onClose)) onClose(); };
  return <div className="home-v2-popup" hidden={!open}>
    <section aria-label="Update Activity" aria-modal="true" className="home-v2-popup__panel" role="dialog">
      <div className="home-v2-popup__heading"><div><span className="home-v2-kicker">Today</span><h2>Update Activity</h2></div><button onClick={requestClose} type="button">Close</button></div>
      <ProtectedActivityAccess><ActivityEntryClient embeddedToday embeddedOpen={open} onEmbeddedClose={requestClose} /></ProtectedActivityAccess>
    </section>
  </div>;
}

export function HomeActivityRepositoryStatus() {
  const now = useHomeProjectionClock();
  const { state } = useAuthSession();
  const personalRep = resolveAuthenticatedPersonalRepContext(state);
  const { durableStorageStatus, listActivityRowsForRep } = useActivityRepository();
  const { periodKey, targetValue } = usePrivatePlanningSession();
  const official = useOwnOfficialGoal();
  const currentRep = personalRep.kind === "resolved" ? personalRep.context.rep : undefined;
  const currentRepId = currentRep?.id;
  const calendar = useWorkingCalendar({
    monthKey: getAgencyCalendarDate(now).slice(0, 7), enabled: Boolean(currentRepId),
  });
  const projectionCalendar = useMemo(() => projectionCalendarInputFromRead({ status: calendar.status, snapshot: calendar.snapshot }),
    [calendar.status, calendar.snapshot]);
  const rows = useMemo(
    () => (currentRepId ? listActivityRowsForRep(currentRepId) : []),
    [currentRepId, listActivityRowsForRep],
  );
  const progressModel = useMemo(
    () => {
      const model = buildHomeProgressModel({
        activityReadState: { kind: durableStorageStatus.kind },
        productionActivityTruthSlice: PRODUCTION_ACTIVITY_TRUTH_MODE && durableStorageStatus.kind === "available",
        dailyGoals: official.dailyGoals,
        goal: official.goal,
        projectionCalendar,
        now,
        privatePlanningTarget: { periodKey, targetValue },
        repId: currentRepId,
        rows,
      });
      return { ...model, goalProgress: guardOwnOfficialGoalResult(official.state, model.goalProgress),
        homeProjection: guardOwnOfficialGoalResult(official.state, model.homeProjection),
        pyramidProgress: guardOwnOfficialGoalResult(official.state, model.pyramidProgress) };
    },
    [currentRepId, durableStorageStatus.kind, now, official, periodKey, projectionCalendar, rows, targetValue],
  );
  if (!currentRep) {
    return (
      <section className="august-section" aria-labelledby="home-computed-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Home computed display</p>
          <h2 id="home-computed-title">Current Rep Context</h2>
        </div>
      </section>
    );
  }

  return <><OwnOfficialGoalReadNotice /><HomeProgressOverview dailyGoals={official.dailyGoals}
    dailyGoalStatus={official.state.kind === "available" ? undefined : official.state.kind === "loading" ? "Loading goals" : "Goals unavailable"}
    displayName={currentRep.displayName} officialTarget={official.goal?.targetValue} progressModel={progressModel} storageKind={durableStorageStatus.kind} targetValue={targetValue} todayKey={getAgencyCalendarDate(now)}
    repId={currentRepId} actorUserId={state.kind === "authenticated" ? state.context.user.id : undefined}
    actorAgencyId={state.kind === "authenticated" ? state.context.user.agencyId : undefined}
    calendarStatus={calendar.status} calendarSnapshot={calendar.snapshot} /></>;
}

export function HomeProgressOverview({ dailyGoals = noConfiguredDailyGoals, dailyGoalStatus, displayName, officialTarget, progressModel, storageKind, targetValue, todayKey, repId, actorUserId, actorAgencyId, calendarStatus, calendarSnapshot }: {
  dailyGoals?: readonly DailyActivityGoal[];
  dailyGoalStatus?: string;
  officialTarget?: number;
  displayName: string;
  progressModel: HomeProgressModel;
  storageKind: StorageKind;
  targetValue: number | undefined;
  todayKey?: string;
  repId?: string;
  actorUserId?: string;
  actorAgencyId?: string;
  calendarStatus?: string;
  calendarSnapshot?: WorkingCalendarSnapshot;
}) {
  const [activityOpen, setActivityOpen] = useState(false);
  const [activityMounted, setActivityMounted] = useState(false);
  const [competitionRefreshKey, setCompetitionRefreshKey] = useState(0);
  const activityOpener = useRef<HTMLButtonElement | null>(null);
  const openActivity = (opener: HTMLButtonElement) => {
    activityOpener.current = opener;
    setActivityMounted(true);
    setActivityOpen(true);
  };
  const todayRow = progressModel.todayRow;
  const privatePlanningProgress = progressModel.privatePlanningProgress;
  const dailyPlans = buildDailyTargetPlans({ dailyGoals, todayRow, targetStatus: dailyGoalStatus });
  const dayLabel = todayKey && /^\d{4}-\d{2}-\d{2}$/.test(todayKey)
    ? new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(`${todayKey}T12:00:00Z`))
    : undefined;
  const firstName = displayName.trim().split(/\s+/)[0] || displayName;
  return <section className="august-section home-rep-panel home-command-center home-v2" aria-label={`Home for ${displayName}`}>
    <div className="home-v2-greeting">
      {dayLabel ? <time dateTime={todayKey}>{dayLabel}</time> : null}
      <h1>Make today count, {firstName}.</h1>
      <p>Your next conversation could make someone&apos;s day.</p>
      <button className="home-v2-mobile-entry" onClick={(event) => openActivity(event.currentTarget)} type="button">Update Activity <span aria-hidden="true">→</span></button>
    </div>
    <HomeMonthSummary progressModel={progressModel} officialTarget={officialTarget} storageKind={storageKind} />
    <HomePyramid dailyPlans={dailyPlans} progress={progressModel.pyramidProgress} storageKind={storageKind}
      todayRow={todayRow} todayKey={todayKey} calendarStatus={calendarStatus} calendarSnapshot={calendarSnapshot}
      onOpenActivity={openActivity} />
    <div className="home-v2-lower">
      <HomeCompetitionOrWeek repId={repId} actorUserId={actorUserId} actorAgencyId={actorAgencyId}
        progressModel={progressModel} refreshKey={competitionRefreshKey} />
      <HomeRecognition progress={progressModel.pyramidProgress} calendarStatus={calendarStatus}
        calendarSnapshot={calendarSnapshot} todayKey={todayKey} todayRow={todayRow}
        hasGoals={dailyPlans.some((plan) => plan.targetValue !== undefined)} />
      <GoalsSnapshotCard planningProgress={privatePlanningProgress} targetValue={targetValue} />
    </div>
    {activityMounted ? <HomeActivityPopup open={activityOpen} onClose={() => {
      setActivityOpen(false);
      setCompetitionRefreshKey((current) => current + 1);
      requestAnimationFrame(() => activityOpener.current?.focus());
    }} /> : null}
  </section>;
}
