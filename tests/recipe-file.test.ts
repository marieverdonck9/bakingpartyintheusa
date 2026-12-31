import { describe, expect, test } from "bun:test";
import { tidyRecipe } from "../src/lib/recipe-file";

const tidy = `{
  "title": "Pie",
  "description": "Good pie.",
  "category": "pastries",
  "date": "2026-12-27",
  "steps": ["Bake."]
}
`;

describe("tidyRecipe", () => {
  test("leaves a tidy recipe unchanged", async () => {
    expect(await tidyRecipe(tidy)).toEqual({ text: tidy, problems: [] });
  });

  test("repairs indentation and trailing commas", async () => {
    const messy = tidy
      .replace('  "title"', '      "title"')
      .replace('["Bake."]', '["Bake.",],');
    expect(await tidyRecipe(messy)).toEqual({ text: tidy, problems: [] });
  });

  test("points to the line of a missing comma and keeps the file", async () => {
    const broken = tidy.replace('"Pie",', '"Pie"');
    const { text, problems } = await tidyRecipe(broken);
    expect(text).toBe(broken);
    expect(problems).toHaveLength(1);
    expect(problems[0]?.line).toBe(3);
    expect(problems[0]?.message).toContain("missing comma");
  });

  test("reports two commas in a row", async () => {
    const { problems } = await tidyRecipe(
      tidy.replace('["Bake."]', '["Bake.",,"Cool."]'),
    );
    expect(problems[0]?.message).toContain("two commas");
  });

  test("names the field that breaks the schema", async () => {
    const { problems } = await tidyRecipe(
      tidy.replace(
        '"steps"',
        '"makes": { "count": 1, "name": "cup", "cups": "pies" }, "steps"',
      ),
    );
    expect(problems.map(({ message }) => message)).toEqual([
      'In "makes": Unrecognized key: "cups"',
    ]);
  });
});
