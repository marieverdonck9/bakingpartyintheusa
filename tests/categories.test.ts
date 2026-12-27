import { describe, expect, test } from "bun:test";
import { categoryLabel, uniqueCategories } from "../src/lib/categories";

describe("categoryLabel", () => {
  test("capitalizes the first letter only", () => {
    expect(categoryLabel("buns")).toBe("Buns");
    expect(categoryLabel("ice cream")).toBe("Ice cream");
  });
});

describe("uniqueCategories", () => {
  test("lists each category once in alphabetical order", () => {
    expect(uniqueCategories(["cookies", "buns", "cookies", "bread"])).toEqual([
      "bread",
      "buns",
      "cookies",
    ]);
  });

  test("returns nothing without recipes", () => {
    expect(uniqueCategories([])).toEqual([]);
  });
});
