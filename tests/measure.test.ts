import { describe, expect, test } from "bun:test";
import {
  describeIngredient,
  formatYield,
  nameFor,
  type Ingredient,
} from "../src/lib/measure";

const flour: Ingredient = {
  name: "flour",
  us: { amount: 2.25, unit: "cup" },
  metric: { amount: 280, unit: "g" },
};

const egg: Ingredient = { name: "egg", plural: "eggs", count: 2 };

function usAmount(us: NonNullable<Ingredient["us"]>, factor = 1): string {
  return describeIngredient({ name: "x", us }, "us", factor).amount;
}

describe("US amounts", () => {
  test.each([
    [1, "cup", 1, "1 cup"],
    [0.333, "cup", 1, "⅓ cup"],
    [0.333, "cup", 3, "1 cup"],
    [2.25, "cup", 0.5, "1 cup + 2 tbsp"],
    [1, "cup", 16 / 18, "¾ cup + 2 tbsp"],
    [0.25, "cup", 0.5, "2 tbsp"],
    [2, "tbsp", 2, "¼ cup"],
    [1, "tbsp", 0.5, "1½ tsp"],
    [2, "tsp", 2, "4 tsp"],
    [5, "tbsp", 1, "5 tbsp"],
    [6, "tbsp", 1, "6 tbsp"],
    [3, "tbsp", 1.5, "4½ tbsp"],
    [0.75, "cup", 0.5, "6 tbsp"],
    [0.333, "cup", 0.5, "2½ tbsp"],
    [3, "tbsp", 3, "½ cup + 1 tbsp"],
    [0.875, "cup", 1, "¾ cup + 2 tbsp"],
    [0.25, "tsp", 0.1, "⅛ tsp"],
    [8, "oz", 1.5, "12 oz"],
    [0.5, "lb", 3, "1½ lb"],
  ] as const)("%d %s times %d is %s", (amount, unit, factor, expected) => {
    expect(usAmount({ amount, unit }, factor)).toBe(expected);
  });

  test("stay within one sixteenth of the exact amount from a tablespoon up", () => {
    const glyphs: Record<string, number> = {
      "": 0,
      "⅛": 1 / 8,
      "¼": 1 / 4,
      "⅓": 1 / 3,
      "½": 1 / 2,
      "⅔": 2 / 3,
      "¾": 3 / 4,
    };
    const teaspoons: Record<string, number> = {
      tsp: 1,
      tbsp: 3,
      cup: 48,
      cups: 48,
    };
    const parse = (text: string) =>
      text.split(" + ").reduce((sum, part) => {
        const [, whole = "", glyph = "", unit = ""] =
          /^(\d*)(\D?) (\w+)$/.exec(part) ?? [];
        return (
          sum +
          (Number(whole) + (glyphs[glyph] ?? NaN)) * (teaspoons[unit] ?? NaN)
        );
      }, 0);
    for (let exact = 3; exact <= 480; exact += 0.25) {
      const shown = parse(usAmount({ amount: exact, unit: "tsp" }));
      expect(Math.abs(shown - exact) / exact).toBeLessThanOrEqual(1 / 16);
    }
  });
});

describe("metric amounts", () => {
  test("scale and round to whole grams", () => {
    expect(describeIngredient(flour, "metric", 1).amount).toBe("280 g");
    expect(describeIngredient(flour, "metric", 19 / 18).amount).toBe("296 g");
  });

  test("fall back to the only amount given", () => {
    const salt: Ingredient = { name: "salt", us: { amount: 1, unit: "tsp" } };
    const milk: Ingredient = {
      name: "milk",
      metric: { amount: 50, unit: "ml" },
    };
    expect(describeIngredient(salt, "metric", 1).amount).toBe("1 tsp");
    expect(describeIngredient(milk, "us", 1).amount).toBe("50 ml");
  });
});

describe("counts", () => {
  test.each([
    [0.5, "1", "egg"],
    [0.1, "½", "egg"],
    [0.75, "1½", "eggs"],
    [2, "4", "eggs"],
  ])("times %d gives %s %s", (factor, amount, name) => {
    expect(describeIngredient(egg, "us", factor)).toEqual({ amount, name });
  });
});

test("ingredients without an amount stay empty", () => {
  expect(describeIngredient({ name: "salt" }, "metric", 2)).toEqual({
    amount: "",
    name: "salt",
  });
});

test("yields use the right form", () => {
  const loaf = { count: 1, name: "loaf", plural: "loaves" };
  expect(formatYield(loaf)).toBe("1 loaf");
  expect(nameFor(loaf, 2)).toBe("loaves");
});
