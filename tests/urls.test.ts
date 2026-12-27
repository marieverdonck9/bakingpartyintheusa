import { expect, test } from "bun:test";
import { joinBase, recipeId } from "../src/lib/urls";

test.each([
  ["/", "recipes/pie/", "/recipes/pie/"],
  ["/BP-USA", "recipes/pie/", "/BP-USA/recipes/pie/"],
  ["/BP-USA/", "/favicon.svg", "/BP-USA/favicon.svg"],
  ["/BP-USA", "", "/BP-USA/"],
])("joins %s and %s", (base, path, expected) => {
  expect(joinBase(base, path)).toBe(expected);
});

test("recipeId accepts clean folder names only", () => {
  expect(recipeId("apple-pie/recipe.json")).toBe("apple-pie");
  expect(() => recipeId("Apple Pie/recipe.json")).toThrow("Apple Pie");
});
