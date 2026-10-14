import assert from "node:assert/strict";
import test from "node:test";
import {
  AGENCY_TIME_ZONE, getAgencyCalendarDate, getActivityEditWindow,
  millisecondsUntilNextAgencyDay, observeAgencyCalendarDate,
} from "../src/august-mvp-shell/activity/agency-calendar";
import {
  createInitialActivityFormValues, getTodayDateValue,
  isActivityDateInsideSelfEditWindow, validateActivityEntryForm,
} from "../src/august-mvp-shell/activity/validation";
import { getCurrentRepStatsPeriods, getWorkdayContext } from "../src/august-mvp-shell/stats/periods";
import { clearConfirmedActivityDrafts, getActivityDirtyFields, getActivityVisibleMonthDate } from "../src/august-mvp-shell/activity/activity-request-lifetime";

const hostZones = ["Etc/UTC", "America/Chicago", "America/Los_Angeles", "Asia/Tokyo"];
const cases = [
  ["2026-10-14T01:00:00.000Z", "2026-10-13", "2026-08-01"],
  ["2026-10-14T04:59:59.999Z", "2026-10-13", "2026-08-01"],
  ["2026-10-14T05:00:00.000Z", "2026-10-14", "2026-08-01"],
  ["2026-11-01T01:00:00.000Z", "2026-10-31", "2026-08-01"],
  ["2026-11-01T04:59:59.999Z", "2026-10-31", "2026-08-01"],
  ["2026-11-01T05:00:00.000Z", "2026-11-01", "2026-09-01"],
  ["2027-01-01T05:59:59.999Z", "2026-12-31", "2026-10-01"],
  ["2027-01-01T06:00:00.000Z", "2027-01-01", "2026-11-01"],
  ["2026-03-08T07:59:59.999Z", "2026-03-08", "2026-01-01"],
  ["2026-03-08T08:00:00.000Z", "2026-03-08", "2026-01-01"],
  ["2026-11-01T06:59:59.999Z", "2026-11-01", "2026-09-01"],
  ["2026-11-01T07:00:00.000Z", "2026-11-01", "2026-09-01"],
  ["2028-02-29T06:00:00.000Z", "2028-02-29", "2027-12-01"],
] as const;

for (const zone of hostZones) {
  test(`server/client Central calendar agrees under host timezone ${zone}`, () => {
    const original = process.env.TZ;
    process.env.TZ = zone;
    try {
      assert.equal(AGENCY_TIME_ZONE, "America/Chicago");
      for (const [stamp, today, firstEditableDay] of cases) {
        const now = new Date(stamp);
        assert.equal(getAgencyCalendarDate(now), today, stamp);
        assert.equal(getTodayDateValue(now), today, stamp);
        assert.deepEqual(getActivityEditWindow(now), { today, firstEditableDay }, stamp);
        assert.deepEqual(getActivityEditWindow(today), getActivityEditWindow(now));
        const periods = getCurrentRepStatsPeriods(now);
        assert.equal(periods.find((period) => period.kind === "day")?.key, today);
        const month = periods.find((period) => period.kind === "month")!;
        assert.equal(month.key, today.slice(0, 7));
        assert.deepEqual(getWorkdayContext(month, now),
          getWorkdayContext(month, new Date(`${today}T18:00:00.000Z`)),
          "personal workday/progress input must use the same Central calendar day");
        // The browser uses a resolved calendar key, not its local-midnight instant.
        for (const date of [today, firstEditableDay, "2026-10-14", "2026-08-01", "2026-08-31"] ) {
          assert.equal(isActivityDateInsideSelfEditWindow(date, today),
            isActivityDateInsideSelfEditWindow(date, now), `${stamp} ${date}`);
          assert.equal(validateActivityEntryForm(createInitialActivityFormValues(date), today).valid,
            validateActivityEntryForm(createInitialActivityFormValues(date), now).valid);
        }
        assert.equal(now.toISOString(), stamp, "calendar resolution must not alter the UTC audit instant");
      }
    } finally {
      if (original === undefined) delete process.env.TZ;
      else process.env.TZ = original;
    }
  });
}

test("UTC evening never admits Central tomorrow and keeps the oldest eligible month until Central midnight", () => {
  assert.equal(isActivityDateInsideSelfEditWindow("2026-10-14", new Date("2026-10-14T01:00Z")), false);
  assert.equal(isActivityDateInsideSelfEditWindow("2026-10-13", new Date("2026-10-14T01:00Z")), true);
  assert.equal(isActivityDateInsideSelfEditWindow("2026-08-01", new Date("2026-11-01T01:00Z")), true);
  assert.equal(isActivityDateInsideSelfEditWindow("2026-08-31", new Date("2026-11-01T04:59:59.999Z")), true);
  assert.equal(isActivityDateInsideSelfEditWindow("2026-08-31", new Date("2026-11-01T05:00Z")), false);
  assert.equal(isActivityDateInsideSelfEditWindow("2026-09-01", new Date("2026-11-01T05:00Z")), true);
});

test("invalid dates and clocks fail closed without canonicalizing stored keys", () => {
  for (const date of ["2026-02-30", "2026-1-1", "2026-10-13T00:00Z", "", "2026-13-01"]) {
    assert.equal(isActivityDateInsideSelfEditWindow(date, "2026-10-13"), false, date);
  }
  assert.equal(getAgencyCalendarDate(new Date("invalid")), "");
  assert.equal(getActivityEditWindow(new Date("invalid")), undefined);
  assert.equal(getActivityEditWindow("invalid"), undefined);
  assert.equal(isActivityDateInsideSelfEditWindow("2026-10-13", new Date("invalid")), false);
  const values = createInitialActivityFormValues("2026-08-01");
  assert.equal(validateActivityEntryForm(values, "2026-10-31").valid, true);
  assert.equal(values.date, "2026-08-01");
});

test("Central midnight timer respects 23-hour spring and 25-hour fall days", () => {
  assert.equal(millisecondsUntilNextAgencyDay(new Date("2026-03-08T06:00Z")), 23 * 60 * 60 * 1000);
  assert.equal(millisecondsUntilNextAgencyDay(new Date("2026-11-01T05:00Z")), 25 * 60 * 60 * 1000);
  assert.equal(millisecondsUntilNextAgencyDay(new Date("2026-10-14T04:59:59.999Z")), 1);
  assert.equal(millisecondsUntilNextAgencyDay(new Date("2027-01-01T05:59:59.999Z")), 1);
});

test("Central month rollover keeps unsaved drafts reviewable until saved or explicitly discarded", () => {
  const draft = { ...createInitialActivityFormValues("2026-10-31"), calls: "12" };
  const drafts = { "2026-10-31": draft };
  const today = getAgencyCalendarDate(new Date("2026-11-01T05:00:00.001Z"));
  assert.equal(getActivityVisibleMonthDate(today, Object.keys(drafts)), "2026-10-01");
  assert.equal(isActivityDateInsideSelfEditWindow(draft.date, today), true);
  assert.equal(validateActivityEntryForm(draft, today).valid, true);
  assert.equal(Object.values(drafts).filter((value) => value.date.startsWith("2026-10")).length, 1);
  const saved = clearConfirmedActivityDrafts(drafts, drafts);
  assert.equal(getActivityVisibleMonthDate(today, Object.keys(saved)), "2026-11-01");
  assert.equal(getActivityVisibleMonthDate(today, []), "2026-11-01", "explicit discard may advance the month");
  const newerDraft = { "2026-10-31": { ...draft, calls: "15" } };
  const retained = clearConfirmedActivityDrafts(newerDraft, drafts);
  assert.equal(getActivityVisibleMonthDate(today, Object.keys(retained)), "2026-10-01");
  assert.equal(retained["2026-10-31"].calls, "15");
  assert.equal(getActivityVisibleMonthDate("2027-02-01", Object.keys(drafts)), "2026-10-01");
  assert.equal(isActivityDateInsideSelfEditWindow(draft.date, "2027-02-01"), false,
    "an expired draft must stay visible but protected, never become silently writable");
});

test("interrupted tab clock refreshes after Central midnight/resume and rejects callbacks after cleanup", () => {
  let now = new Date("2026-10-14T04:59:59.000Z");
  let nextId = 0;
  const timers = new Map<number, { callback: () => void; delay: number }>();
  const dates: string[] = [];
  const observer = observeAgencyCalendarDate((date) => dates.push(date), {
    now: () => now,
    schedule: (callback, delay) => { const id = ++nextId; timers.set(id, { callback, delay }); return id; },
    cancel: (id) => { timers.delete(id); },
  });
  assert.equal(dates.at(-1), "2026-10-13");
  assert.equal(timers.get(1)?.delay, 1001);
  const oldCallback = timers.get(1)!.callback;
  now = new Date("2026-10-14T05:00:00.001Z");
  oldCallback();
  assert.equal(dates.at(-1), "2026-10-14");
  assert.equal(timers.size, 1);
  now = new Date("2026-11-01T05:00:00.001Z");
  observer.refresh();
  assert.equal(dates.at(-1), "2026-11-01");
  assert.equal(timers.size, 1);
  const lateCallback = [...timers.values()][0].callback;
  observer.stop();
  assert.equal(timers.size, 0);
  const count = dates.length;
  lateCallback();
  observer.refresh();
  assert.equal(dates.length, count);
});

test("reverted baseline-equal draft cannot pin the calendar after month rollover", () => {
  const baseline = { ...createInitialActivityFormValues("2026-10-31"), calls: "12" };
  let draft = { ...baseline, calls: "15" };
  const visibleMonth = () => getActivityVisibleMonthDate("2026-11-01", [draft.date],
    () => getActivityDirtyFields(draft, baseline).length > 0);
  assert.equal(visibleMonth(), "2026-10-01");
  draft = { ...draft, calls: "12" };
  assert.equal(getActivityDirtyFields(draft, baseline).length, 0);
  assert.equal(visibleMonth(), "2026-11-01");
  assert.equal(getActivityVisibleMonthDate("2026-11-01", [draft.date], () => true), "2026-10-01",
    "an in-flight or unconfirmed save can keep its month visible even with equal current values");
});
