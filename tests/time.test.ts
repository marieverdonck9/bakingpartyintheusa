import { describe, expect, test } from "bun:test";
import { formatMinutes, totalMinutes } from "../src/lib/time";

describe("formatMinutes", () => {
  test.each([
    [45, "45 min"],
    [60, "1 hr"],
    [135, "2 hr 15 min"],
  ])("formats %d minutes as %s", (minutes, expected) => {
    expect(formatMinutes(minutes)).toBe(expected);
  });
});

test("totalMinutes counts missing parts as zero", () => {
  expect(totalMinutes({ prep: 20, bake: 12 })).toBe(32);
  expect(totalMinutes({})).toBe(0);
});
