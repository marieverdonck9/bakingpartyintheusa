import { describe, expect, test } from "bun:test";
import { matches } from "../src/lib/search";

const recipe = { text: "Crème brûlée tart vanilla", category: "pastries" };

describe("matches", () => {
  test("accepts everything for an empty query", () => {
    expect(matches(recipe, { text: "", category: "" })).toBe(true);
  });

  test("ignores case, accents, and surrounding space", () => {
    expect(matches(recipe, { text: " CREME ", category: "" })).toBe(true);
  });

  test("requires every word in any order", () => {
    expect(matches(recipe, { text: "vanilla tart", category: "" })).toBe(true);
    expect(matches(recipe, { text: "vanilla cake", category: "" })).toBe(false);
  });

  test("requires the selected category", () => {
    expect(matches(recipe, { text: "tart", category: "pastries" })).toBe(true);
    expect(matches(recipe, { text: "tart", category: "cakes" })).toBe(false);
  });
});
