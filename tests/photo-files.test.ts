import { expect, test } from "bun:test";
import { comparePhotoPaths, parsePhotoPath } from "../src/lib/photo-files";

test("reads the recipe and name from a path", () => {
  expect(
    parsePhotoPath("../content/recipes/apple-pie/IMG_1.final.JPG"),
  ).toEqual({ recipeId: "apple-pie", name: "img_1.final" });
});

test("puts the cover first and sorts the rest by number", () => {
  const paths = ["p/10.jpg", "p/2.jpg", "p/Cover.JPG", "p/1.png"];
  expect(paths.sort(comparePhotoPaths)).toEqual([
    "p/Cover.JPG",
    "p/1.png",
    "p/2.jpg",
    "p/10.jpg",
  ]);
});
