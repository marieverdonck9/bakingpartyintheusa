import { describe, expect, test } from "bun:test";
import saltedCaramel from "../src/content/recipes/salted-caramel/recipe.json";
import { recipeSchema } from "../src/lib/schema";

const recipe = {
  title: "Pie",
  description: "Good pie.",
  category: "pastries",
  date: "2026-12-27",
  steps: ["Bake."],
};

function accepts(changes: object): boolean {
  return recipeSchema.safeParse({ ...recipe, ...changes }).success;
}

describe("recipeSchema", () => {
  test("accepts a minimal recipe and a link-only recipe", () => {
    const source = { name: "Kitchen", url: "https://example.com/pie" };
    expect(accepts({})).toBe(true);
    expect(accepts({ steps: [], source })).toBe(true);
  });

  test("accepts the salted caramel recipe content", () => {
    expect(recipeSchema.safeParse(saltedCaramel).success).toBe(true);
  });

  test("accepts any category and normalizes it", () => {
    const { category } = recipeSchema.parse({ ...recipe, category: " Buns " });
    expect(category).toBe("buns");
  });

  test.each([
    ["no steps or source", { steps: [] }],
    ["an empty title", { title: " " }],
    ["an empty category", { category: " " }],
    ["an unknown field", { titel: "Pie" }],
    ["a script link", { instagramPost: "javascript:alert(1)" }],
    ["a yield over the limit", { makes: { count: 1000, name: "pie" } }],
    [
      "a count together with a unit",
      {
        ingredients: [
          {
            items: [{ name: "egg", count: 1, us: { amount: 1, unit: "cup" } }],
          },
        ],
      },
    ],
  ])("rejects %s", (_, changes) => {
    expect(accepts(changes)).toBe(false);
  });
});
