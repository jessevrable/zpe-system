import assert from "node:assert/strict";
import test from "node:test";
import { formatStatsDate, formatStatsDateText, formatStatsMonth, formatStatsRangeLabel, formatStatsSavedAt } from "../src/august-mvp-shell/stats/date-display";

test("calendar dates use short months, numeric days and the original year", () => {
  for (const [key, label] of [
    ["2026-10-01", "Oct 1, 2026"], ["2026-10-04", "Oct 4, 2026"],
    ["2026-12-31", "Dec 31, 2026"], ["2027-01-01", "Jan 1, 2027"],
    ["2024-02-29", "Feb 29, 2024"], ["2000-02-29", "Feb 29, 2000"],
    ["0100-01-01", "Jan 1, 0100"],
  ]) assert.equal(formatStatsDate(key), label);
});

test("invalid calendar values stay explicit instead of rolling into another date", () => {
  for (const invalid of ["2026-02-29", "1900-02-29", "2026-04-31", "2026-13-01", "2026-10-00", "2026-1-1", "not a date"])
    assert.equal(formatStatsDate(invalid), invalid);
});

test("ranges retain single days, cross-year endpoints and the nominal not-arrived window", () => {
  assert.equal(formatStatsRangeLabel("2026-10-01"), "Oct 1, 2026");
  assert.equal(formatStatsRangeLabel("2026-10-01 to 2026-10-04"), "Oct 1, 2026 to Oct 4, 2026");
  assert.equal(formatStatsRangeLabel("2026-12-28 to 2027-01-03"), "Dec 28, 2026 to Jan 3, 2027");
  assert.equal(formatStatsRangeLabel("Oct 1, 2026 - Oct 4, 2026"), "Oct 1, 2026 to Oct 4, 2026");
  assert.equal(formatStatsRangeLabel("2026-10-16 to 2026-10-31 (not arrived)"), "Oct 16, 2026 to Oct 31, 2026 (not arrived)");
});

test("evidence dates format without changing numeric inputs or month keys", () => {
  assert.equal(formatStatsDateText("soldAllstateItems; 2026-10-01 to 2026-10-04; selected 12; whole period 40"),
    "soldAllstateItems; Oct 1, 2026 to Oct 4, 2026; selected 12; whole period 40");
  assert.equal(formatStatsDateText("Monthly 2026-10; threshold 100; 2026-02-30 invalid"), "Monthly 2026-10; threshold 100; 2026-02-30 invalid");
  assert.equal(formatStatsMonth("2026-10"), "October 2026");
  assert.equal(formatStatsMonth("2027-01"), "January 2027");
  assert.equal(formatStatsMonth("2026-13"), "2026-13");
});

test("display is independent of viewer timezone while saved instants retain Chicago DST and time", () => {
  const previous = process.env.TZ;
  try {
    for (const timezone of ["UTC", "America/Los_Angeles", "Pacific/Kiritimati", "Asia/Tokyo"]) {
      process.env.TZ = timezone;
      assert.equal(formatStatsDate("2027-01-01"), "Jan 1, 2027");
      assert.equal(formatStatsSavedAt("2027-01-01T00:15:00Z"), "Dec 31, 2026, 6:15:00 PM CST");
      assert.equal(formatStatsSavedAt("2026-03-08T07:59:59Z"), "Mar 8, 2026, 1:59:59 AM CST");
      assert.equal(formatStatsSavedAt("2026-03-08T08:00:00Z"), "Mar 8, 2026, 3:00:00 AM CDT");
    }
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
  assert.equal(formatStatsSavedAt("invalid"), "Unavailable");
});
