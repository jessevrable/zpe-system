"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useAuthSession } from "../auth";
import { getHomeProjectionWindow } from "../august-mvp-shell/activity/home-projection";
import { homeDefaultViewEvent } from "../august-mvp-shell/home-view-navigation";
import { useHomeProjectionClock } from "../august-mvp-shell/activity/use-home-projection-clock";
import { activityContextHref } from "../august-mvp-shell/activity/activity-context-navigation";
import { PyramidArtwork } from "../august-mvp-shell/activity/pyramid-artwork";
import { loadCompetitionLeaderboard } from "../competition/leaderboard-api-client";
import type { CompetitionLeaderboardSnapshot } from "../competition/leaderboard-api";
import { formatRankedPoints } from "../competition/format";
import { competitionWeekWindow } from "../competition/periods";
import type { HomeOverviewResponse, HomePeriod, HomeRepSummary, HomeSelectedResponse,
  HomeTotals } from "./overview-model";
import styles from "./admin-home.module.css";

const periods: { key: HomePeriod; label: string }[] = [
  { key: "today", label: "Today" }, { key: "yesterday", label: "Yesterday" },
  { key: "week", label: "This week" }, { key: "month", label: "Month to date" },
];
type Read<T> = { kind: "loading" } | { kind: "unavailable" } | { kind: "ready"; value: T };
const count = (value: number | null | undefined) => value === null || value === undefined ? "—" : value.toLocaleString("en-US");
const decimal = (value: number | null, suffix = "") => value === null ? "—" :
  `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(value)}${suffix}`;
function dateLabel(value: string) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
    .format(new Date(`${value}T12:00:00Z`));
}
function monthLabel(value: string) {
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${value}-01T12:00:00Z`));
}
function labelPeriod(start: string, end: string) {
  return start === end ? dateLabel(start) : `${dateLabel(start)} – ${dateLabel(end)}`;
}
function savedLabel(value: string) {
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? `Last saved ${new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/Chicago",
    timeZoneName: "short",
  }).format(date)}` : null;
}
function TotalsGrid({ totals }: { totals: HomeTotals | null }) {
  const items = [
    ["Calls", totals?.calls], ["Quotes", totals?.quotes], ["Policies", totals?.policies],
    ["SAI", totals?.sai],
  ] as const;
  return <dl className={styles.totals}>{items.map(([label, value]) =>
    <div key={label}><dt>{label}</dt><dd>{count(value)}</dd></div>)}</dl>;
}
function RecentEntries({ entries, empty, selected = false }: { entries: HomeOverviewResponse["recent"];
  empty: string; selected?: boolean }) {
  if (!entries.length) return <p className={styles.empty}>{empty}</p>;
  return <ul className={styles.recent}>{entries.map((entry) => <li key={`${entry.repId}-${entry.date}`}>
    <div><strong>{selected ? dateLabel(entry.date) : entry.repName}</strong><small>{selected ? "Activity date" : dateLabel(entry.date)}</small></div>
    <span>{count(entry.calls)} calls · {count(entry.quotes)} quotes · {count(entry.policies)} policies · {count(entry.sai)} SAI</span>
    {entry.savedAt && savedLabel(entry.savedAt) ? <small>{savedLabel(entry.savedAt)}</small> : null}
  </li>)}</ul>;
}
function TeamCompetition({ contest, today }: { contest: NonNullable<CompetitionLeaderboardSnapshot["current"]>; today: string }) {
  const board = contest.board;
  const week = competitionWeekWindow(today);
  const isWeekly = contest.summary.startDate === week.startDate && contest.summary.endDate === week.endDate;
  const formatted = board.status === "COMPUTABLE" ? formatRankedPoints(board.rows) : {};
  return <section className={`${styles.card} ${styles.competitionCard}`} aria-labelledby="admin-competition-title">
    <div className={styles.sectionHead}><div><span className={styles.kicker}>Team competition</span>
      <h2 id="admin-competition-title">{isWeekly ? "The weekly race." : "The current race."}</h2></div><span className={styles.live}>Live</span></div>
    <div className={styles.contestFeature}><span aria-hidden="true">✦</span><div><strong>{contest.summary.name}</strong>
      <small>{dateLabel(contest.summary.startDate)}–{dateLabel(contest.summary.endDate)}</small></div></div>
    {board.status === "COMPUTABLE" && board.hasAcceptedInputs ? <ol className={styles.standings}>
      {board.rows.slice(0, 3).map((row) => <li key={row.repId}><span>{row.rank}</span><strong>{row.displayName}</strong>
        <small>{formatted[row.repId]?.text ?? "—"} pts</small></li>)}
    </ol> : <p className={styles.empty}>Standings will appear when accepted Activity is available.</p>}
    <Link className={styles.cardLink} href="/leaderboard">Full standings <span aria-hidden="true">→</span></Link>
  </section>;
}
function RepQuoteRatio({ totals, metric }: { totals: HomeTotals | null; metric: "policies" | "sai" }) {
  const numerator = totals?.[metric], quotes = totals?.quotes;
  const value = numerator === undefined || !quotes ? "-" : metric === "policies"
    ? decimal(100 * numerator / quotes, "%") : decimal(numerator / quotes);
  const detail = totals === null ? "Activity unavailable" : quotes === 0 ? "0 quotes · not computable" :
    `${count(numerator)} ${metric === "policies" ? "policies" : "SAI"} / ${count(quotes)} quotes`;
  return <span className={styles.repRatio}><strong>{value}{value !== "-" && metric === "sai" ? <small> items / quote</small> : null}</strong>
    <small>{detail}</small></span>;
}
function RepTable({ reps, onSelect, period }: { reps: HomeRepSummary[]; onSelect: (id: string) => void;
  period: HomePeriod }) {
  return <><div className={styles.tableScroll}><table className={styles.table}>
    <thead><tr><th scope="col">Rep</th>
      <th scope="col">{period === "today" ? "Today" : period === "yesterday" ? "Yesterday" : period === "week" ? "This week" : "MTD"} calls</th>
      <th scope="col">Quotes</th><th scope="col">Policies / quote</th><th scope="col">SAI / quote</th>
      <th scope="col">SAI / month goal</th><th scope="col">Projected finish</th></tr></thead>
    <tbody>{reps.map((rep) => <tr key={rep.id}><th scope="row"><button onClick={() => onSelect(rep.id)} type="button">{rep.name}</button>
      <small>{rep.positionName ?? (rep.goalStatus === "unavailable" ? "Role unavailable" : "Position not set")}</small></th>
      <td><strong>{count(rep.periodTotals?.calls)}</strong><small>{rep.callTarget === null ? "Role target unavailable" : `${count(rep.callTarget)} expected across ${rep.eligibleDays} eligible ${rep.eligibleDays === 1 ? "day" : "days"}`}</small></td>
      <td>{count(rep.periodTotals?.quotes)}</td>
      <td><RepQuoteRatio totals={rep.periodTotals} metric="policies" /></td>
      <td><RepQuoteRatio totals={rep.periodTotals} metric="sai" /></td>
      <td><strong>{count(rep.monthSai)}{rep.goalStatus === "available" ? ` / ${count(rep.monthGoal)}` : null}</strong>
        <small>{rep.goalStatus === "unconfigured" ? "Monthly goal not set" : rep.goalStatus === "unavailable" ? "Monthly goal unavailable" : "This month"}</small></td>
      <td>{count(rep.projectedFinish)}</td></tr>)}</tbody>
  </table></div><div className={styles.mobileReps}>{reps.map((rep) => <article key={rep.id} className={styles.mobileRep}>
    <div className={styles.mobileRepHead}><span className={styles.avatar} aria-hidden="true">{rep.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2)}</span>
      <div><button onClick={() => onSelect(rep.id)} type="button">{rep.name}</button>
        <small>{rep.positionName ?? (rep.goalStatus === "unavailable" ? "Role unavailable" : "Position not set")}</small></div></div>
    <div className={styles.mobileRepPreview}><strong>{count(rep.monthSai)} SAI</strong><span>{count(rep.periodTotals?.calls)} calls · {count(rep.periodTotals?.quotes)} quotes</span></div>
    <details><summary>Details <span aria-hidden="true">+</span></summary><dl><div><dt>SAI this month</dt><dd>{count(rep.monthSai)}</dd></div>
      <div><dt>Month goal</dt><dd>{rep.goalStatus === "unconfigured" ? "Not set" : count(rep.monthGoal)}</dd></div>
      <div><dt>Projected finish</dt><dd>{count(rep.projectedFinish)}</dd></div>
      <div><dt>{period === "today" ? "Today" : period === "yesterday" ? "Yesterday" : period === "week" ? "This week" : "MTD"} calls</dt><dd>{count(rep.periodTotals?.calls)}</dd></div>
      <div><dt>Quotes</dt><dd>{count(rep.periodTotals?.quotes)}</dd></div>
      <div><dt>Policies / quote</dt><dd><RepQuoteRatio totals={rep.periodTotals} metric="policies" /></dd></div>
      <div><dt>SAI / quote</dt><dd><RepQuoteRatio totals={rep.periodTotals} metric="sai" /></dd></div></dl>
    <p>{rep.callTarget === null ? "Call context unavailable" : `${count(rep.periodTotals?.calls)} / ${count(rep.callTarget)} calls across ${rep.eligibleDays} eligible ${rep.eligibleDays === 1 ? "day" : "days"}`}</p></details>
  </article>)}</div></>;
}
export function TeamOverview({ value, onSelect, competition }: { value: HomeOverviewResponse; onSelect: (id: string) => void;
  competition?: NonNullable<CompetitionLeaderboardSnapshot["current"]> | null }) {
  const { coverage, team, range } = value;
  const [show, setShow] = useState<"all" | "saved" | "empty" | "unavailable">("all");
  const [sort, setSort] = useState<"name" | "calls" | "sai">("name");
  const visibleReps = value.reps.filter((rep) => {
    if (show === "all") return true;
    if (show === "unavailable") return rep.activity === "unavailable";
    if (rep.activity !== "available") return false;
    return show === "saved" ? rep.recent.length > 0 : rep.recent.length === 0;
  }).sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name);
    const difference = sort === "calls" ? (b.periodTotals?.calls ?? -1) - (a.periodTotals?.calls ?? -1) :
      (b.monthSai ?? -1) - (a.monthSai ?? -1);
    return difference || a.name.localeCompare(b.name);
  });
  return <div className={styles.body}>
    <section className={styles.teamBand} aria-label="Team activity totals">
      <TotalsGrid totals={team} />
      <div className={styles.ratios} aria-label="Quote relationships">
        <div><span className={styles.kicker}>Policies / quotes</span><strong>{decimal(value.policiesPerQuote, "%")}</strong>
          <small>{team ? team.quotes ? `${count(team.policies)} policies / ${count(team.quotes)} quotes` : "0 quotes · ratio unavailable" : "Activity pending"}</small></div>
        <div><span className={styles.kicker}>SAI / quotes</span><strong>{value.saiPerQuote === null ? "—" : <>{decimal(value.saiPerQuote)} <small>items / quote</small></>}</strong>
          <small>{team ? team.quotes ? `${count(team.sai)} SAI / ${count(team.quotes)} quotes` : "0 quotes · ratio unavailable" : "Activity pending"}</small></div>
      </div>
    </section>
    <div className={styles.teamContext}><span>{labelPeriod(range.start, range.end)} · {range.key === "today" ? "Day in progress" : "Saved Activity"}</span>
      <span className={coverage.complete ? styles.coverage : styles.coverageWarning}>
        {coverage.complete ? `${coverage.read} of ${coverage.expected} Reps covered` : `Coverage incomplete · ${coverage.read} of ${coverage.expected} Reps`}
      </span></div>
    {!coverage.complete ? <p className={styles.notice} role="status">Team totals are pending while Rep Activity is incomplete. Individual rows remain available.</p> : null}
    <div className={styles.columns}>
      <section className={styles.card} aria-labelledby="admin-reps-title"><div className={styles.sectionHead}>
        <div><span className={styles.kicker}>Individual pace</span><h2 id="admin-reps-title">Your team</h2></div>
        <small>{labelPeriod(range.start, range.end)} activity · {monthLabel(range.today.slice(0, 7))} pace</small></div>
        {value.reps.length ? <><div className={styles.tableControls}>
          <label>Show<select aria-label="Show Reps" value={show} onChange={(event) => setShow(event.target.value as typeof show)}>
            <option value="all">All Reps</option><option value="saved">With saved work</option>
            <option value="empty">Without saved work</option><option value="unavailable">Activity unavailable</option>
          </select></label>
          <label>Sort<select aria-label="Sort Reps" value={sort} onChange={(event) => setSort(event.target.value as typeof sort)}>
            <option value="name">Name</option><option value="calls">Period calls</option><option value="sai">Monthly SAI</option>
          </select></label><span>{visibleReps.length} of {value.reps.length} Reps shown · Totals above: all eligible Reps</span></div>
          {visibleReps.length ? <RepTable reps={visibleReps} onSelect={onSelect} period={range.key} /> :
            <p className={styles.empty}>No Reps match this view.</p>}</> : <p className={styles.empty}>No eligible operational Reps.</p>}
      </section>
      <div className={styles.bottom}><section className={styles.card} aria-labelledby="admin-recent-title"><div className={styles.sectionHead}>
        <div><span className={styles.kicker}>Recent Activity</span><h2 id="admin-recent-title">Saved work</h2></div></div>
        <RecentEntries entries={value.recent} empty={coverage.complete ? "No saved Activity in this period." : "Recent Activity unavailable while coverage is incomplete."} />
      </section>{competition ? <TeamCompetition contest={competition} today={range.today} /> : null}</div>
    </div>
  </div>;
}
export function SelectedRep({ value }: { value: HomeSelectedResponse }) {
  const { rep, range } = value;
  const goalLabel = rep.goalStatus === "unavailable" ? "Official goal unavailable" :
    rep.goalStatus === "unconfigured" ? "No goal set" : `of ${count(rep.monthGoal)} official goal`;
  const goalPercent = rep.goalStatus === "available" && rep.monthSai !== null && rep.monthGoal !== null && rep.monthGoal > 0
    ? Math.min(100, Math.max(0, rep.monthSai / rep.monthGoal * 100)) : null;
  const pyramidState = rep.pyramid.every((path) => path.target === null)
    ? rep.goalStatus === "unavailable" ? "Daily goals unavailable" : "Daily goals not configured"
    : rep.pyramidEarned === null ? "Eligibility unavailable" : !rep.pyramidDayEligible ? "No Pyramid day today"
    : rep.pyramidEarned ? "Earned today" : rep.pyramid.some((path) => path.actual !== null) ? "In progress" : "Ready to start";
  return <div className={styles.body}>
    <section className={styles.selectedHero} aria-labelledby="admin-rep-title">
      <div><span className={styles.kicker}>Rep Home · read only</span><h2 id="admin-rep-title">{rep.name}</h2>
        <p>{rep.positionName ?? "Position unavailable"} · {monthLabel(range.today.slice(0, 7))}</p></div>
      <div className={styles.selectedLinks}><Link href={activityContextHref({ repId: rep.id, month: range.today.slice(0, 7) }) ?? "/activity"}>View Activity</Link>
        <Link href="/rep-stats">Open Stats · choose Rep</Link></div>
    </section>
    {rep.activity === "unavailable" ? <p className={styles.notice} role="status">Saved Activity is unavailable for this Rep. No totals or Pyramid result are shown.</p> : null}
    <div className={styles.selectedMetrics}>
      <div><span className={styles.kicker}>SAI this month</span><strong>{count(rep.monthSai)}</strong><small>{goalLabel}</small>
        {goalPercent !== null ? <div className={styles.monthTrack} role="progressbar" aria-label="Selected Rep monthly SAI goal progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={goalPercent}><i style={{ width: `${goalPercent}%` }} /></div> : null}</div>
      <div><span className={styles.kicker}>Households this month</span><strong>{count(rep.monthHouseholds)}</strong><small>Reported Activity count</small></div>
      <div><span className={styles.kicker}>Projected finish</span><strong>{count(rep.projectedFinish)}</strong>{rep.projectionContext ? <small>Through {dateLabel(rep.projectionContext)} · rounded down</small> : null}</div>
    </div>
    <div className={styles.selectedGrid}>
      <section className={styles.pyramid} aria-labelledby="admin-pyramid-title"><div className={styles.sectionHead}>
        <div><span className={styles.kicker}>Today&apos;s Pyramid</span><h2 id="admin-pyramid-title">Four paths. One Pyramid.</h2></div>
      </div>
        <svg className={styles.watermark} viewBox="0 0 900 700" aria-hidden="true"><path d="M450 20 900 700H0Z M450 125 810 670H90Z M450 230 720 640H180Z M450 335 630 610H270Z" /></svg>
        <div className={styles.pyramidBody}><div className={styles.pyramidArt}><PyramidArtwork earned={rep.pyramidEarned === true && rep.pyramidDayEligible === true} />
          <strong className={styles.pyramidState}>{pyramidState}</strong><small>Any one qualifying goal earns today&apos;s Pyramid.</small></div>
          <div className={styles.paths}>{rep.pyramid.map((path) => <div key={path.key}>
            <span>{path.label}</span><strong>{count(path.actual)}{path.target !== null ? <small> / {count(path.target)}</small> : null}</strong>
            <div className={styles.track}><i style={{ width: `${path.met ? 100 : path.actual !== null && path.target ? Math.min(100, path.actual / path.target * 100) : 0}%` }} /></div>
            {path.target !== null ? <small>{path.met && rep.pyramidDayEligible ? "Goal met" : path.actual === null ? "Ready to start" : `${count(Math.max(path.target - path.actual, 0))} to your goal`}</small> : null}
          </div>)}</div></div>
      </section>
      <div className={styles.sideStack}>
        <section className={styles.card} aria-labelledby="admin-calendar-title"><div className={styles.sectionHead}>
          <div><span className={styles.kicker}>Calendar context</span><h2 id="admin-calendar-title">Planned capacity</h2></div></div>
          <p>{rep.calendarStatus === "unavailable" ? "Calendar unavailable." : rep.todayEligible ? "Eligible workday today." : "No eligible workday today."}</p>
          <p>{rep.callTarget === null ? "Call target unavailable for this period." : `${count(rep.periodTotals?.calls)} calls / ${count(rep.callTarget)} role target across ${rep.eligibleDays} eligible ${rep.eligibleDays === 1 ? "day" : "days"}.`}</p>
          {rep.calendarNotes.length ? <ul className={styles.notes}>{rep.calendarNotes.map((item) => <li key={`${item.date}-${item.label}`}><time dateTime={item.date}>{dateLabel(item.date)}</time><span>{item.label}</span></li>)}</ul> : null}
        </section>
        <section className={styles.card} aria-labelledby="admin-rep-recent-title"><div className={styles.sectionHead}>
          <div><span className={styles.kicker}>Saved Activity</span><h2 id="admin-rep-recent-title">{range.label}</h2></div></div>
          <RecentEntries entries={rep.recent} selected empty={rep.activity === "available" ? "No saved Activity in this period." : "Activity unavailable."} />
        </section>
      </div>
    </div>
  </div>;
}

export function AdminHome({ onOpenPersonalHome }: { onOpenPersonalHome?: () => void } = {}) {
  const { state } = useAuthSession();
  const now = useHomeProjectionClock();
  const projectionWindow = getHomeProjectionWindow(now);
  const today = projectionWindow?.today ?? "";
  const clockKey = `${today}:${projectionWindow?.throughDate ?? ""}`;
  const [period, setPeriod] = useState<HomePeriod>("week");
  const [selectedId, setSelectedId] = useState("");
  const [revision, setRevision] = useState(0);
  const actor = state.kind === "authenticated" && state.context.role === "ADMIN" ? state.context : undefined;
  const key = actor ? JSON.stringify([actor.user.id, actor.user.agencyId, actor.capabilities, period, clockKey, revision]) : "";
  const competitionKey = actor ? JSON.stringify([actor.user.id, actor.user.agencyId, today, revision]) : "";
  const [overview, setOverview] = useState<{ key: string; read: Read<HomeOverviewResponse> }>({ key: "", read: { kind: "loading" } });
  const [selected, setSelected] = useState<{ key: string; read: Read<HomeSelectedResponse> }>({ key: "", read: { kind: "loading" } });
  const [competition, setCompetition] = useState<{ key: string; read: Read<CompetitionLeaderboardSnapshot["current"]> }>({ key: "", read: { kind: "loading" } });
  useEffect(() => {
    if (!actor || !today) return;
    const controller = new AbortController();
    void fetch(`/api/august-mvp/home-overview?period=${period}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => ({ response, body: await response.json() as HomeOverviewResponse }))
      .then(({ response, body }) => {
        if (controller.signal.aborted) return;
        if (!response.ok || body.ok !== true || body.scope.userId !== actor.user.id ||
          body.scope.agencyId !== actor.user.agencyId || body.scope.today !== today ||
          body.scope.period !== period || !Array.isArray(body.roster) || !Array.isArray(body.reps)) throw new Error("Home scope unavailable");
        setOverview({ key, read: { kind: "ready", value: body } });
      }).catch(() => { if (!controller.signal.aborted) setOverview({ key, read: { kind: "unavailable" } }); });
    return () => controller.abort();
  }, [actor, key, period, today]);
  useEffect(() => {
    if (!actor || !today) return;
    const controller = new AbortController();
    void loadCompetitionLeaderboard("current", undefined, controller.signal).then((snapshot) => {
      if (controller.signal.aborted) return;
      if (!snapshot.isAdmin || snapshot.agencyId !== actor.user.agencyId ||
        snapshot.userId !== actor.user.id || snapshot.today !== today) throw new Error("Competition scope unavailable");
      setCompetition({ key: competitionKey, read: { kind: "ready", value: snapshot.current } });
    }).catch(() => { if (!controller.signal.aborted) setCompetition({ key: competitionKey, read: { kind: "unavailable" } }); });
    return () => controller.abort();
  }, [actor, competitionKey, today]);
  const overviewRead = overview.key === key ? overview.read : { kind: "loading" as const };
  const roster = overviewRead.kind === "ready" ? overviewRead.value.roster : [];
  const validSelectedId = selectedId && roster.some((rep) => rep.id === selectedId) ? selectedId : "";
  // Keep selected-Rep chrome during roster refresh without trusting stale membership for reads.
  const showingSelectedRep = Boolean(validSelectedId || (selectedId && overviewRead.kind !== "ready"));
  const selectedKey = `${key}:${validSelectedId}`;
  useEffect(() => {
    if (!actor || !today || !validSelectedId) return;
    const controller = new AbortController();
    void fetch(`/api/august-mvp/home-overview?period=today&repId=${encodeURIComponent(validSelectedId)}`,
      { cache: "no-store", signal: controller.signal })
      .then(async (response) => ({ response, body: await response.json() as HomeSelectedResponse }))
      .then(({ response, body }) => {
        if (controller.signal.aborted) return;
        if (!response.ok || body.ok !== true || body.scope.userId !== actor.user.id ||
          body.scope.agencyId !== actor.user.agencyId || body.scope.today !== today ||
          body.scope.period !== "today" || body.scope.repId !== validSelectedId || body.rep.id !== validSelectedId)
          throw new Error("Selected Home scope unavailable");
        setSelected({ key: selectedKey, read: { kind: "ready", value: body } });
      }).catch(() => { if (!controller.signal.aborted) setSelected({ key: selectedKey, read: { kind: "unavailable" } }); });
    return () => controller.abort();
  }, [actor, today, period, selectedKey, validSelectedId]);
  const selectedRead = selected.key === selectedKey ? selected.read : { kind: "loading" as const };
  useEffect(() => {
    const onReturn = () => { if (document.visibilityState === "visible") setRevision((value) => value + 1); };
    window.addEventListener("focus", onReturn); document.addEventListener("visibilitychange", onReturn);
    return () => { window.removeEventListener("focus", onReturn); document.removeEventListener("visibilitychange", onReturn); };
  }, []);
  useEffect(() => {
    const showOverview = () => setSelectedId("");
    window.addEventListener(homeDefaultViewEvent, showOverview);
    return () => window.removeEventListener(homeDefaultViewEvent, showOverview);
  }, []);
  const dateHeading = useMemo(() => today ? new Intl.DateTimeFormat("en-US", {
    weekday: "long", month: "long", day: "numeric", timeZone: "UTC",
  }).format(new Date(`${today}T12:00:00Z`)) : "", [today]);
  if (!actor) return <p role="status">Admin Home is unavailable.</p>;
  return <section className={styles.home} aria-label="Admin Home">
    <header className={styles.header}><div><span className={styles.kicker}>{dateHeading}</span>
      <h1>Your team, in focus.</h1><p>Activity, production and the context behind both.</p></div>
      <div className={styles.controls}>{onOpenPersonalHome ? <button onClick={onOpenPersonalHome} type="button">My Home</button> : null}<label>View<select aria-label="Home view" value={validSelectedId}
        disabled={overviewRead.kind !== "ready"} onChange={(event) => setSelectedId(event.target.value)}>
        <option value="">Team overview</option>{roster.map((rep) => <option key={rep.id} value={rep.id}>{rep.displayName}</option>)}
      </select></label><button onClick={() => setRevision((value) => value + 1)} type="button">Refresh</button></div>
    </header>
    <div className={styles.periodRow}><h2>{showingSelectedRep ? "Rep activity" : "Team activity"}</h2>{!showingSelectedRep ? <nav className={styles.periods} aria-label="Home reporting period">{periods.map((choice) => <button
      aria-current={period === choice.key ? "true" : undefined} className={period === choice.key ? styles.periodActive : ""}
      key={choice.key} onClick={() => setPeriod(choice.key)} type="button">{choice.label}</button>)}</nav> : null}</div>
    {overviewRead.kind !== "ready" ? <div className={styles.status} role="status">{overviewRead.kind === "loading" ? "Loading operating overview…" :
      <>Operating overview unavailable. <button onClick={() => setRevision((value) => value + 1)} type="button">Retry</button></>}</div>
      : validSelectedId ? selectedRead.kind === "ready" ? <SelectedRep value={selectedRead.value} /> :
        <div className={styles.status} role="status">{selectedRead.kind === "loading" ? "Loading Rep Home…" :
          <>Rep Home unavailable. <button onClick={() => setRevision((value) => value + 1)} type="button">Retry</button></>}</div>
      : <TeamOverview value={overviewRead.value} onSelect={setSelectedId}
        competition={competition.key === competitionKey && competition.read.kind === "ready" ? competition.read.value : null} />}
  </section>;
}
