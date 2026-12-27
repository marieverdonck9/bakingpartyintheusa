import { describe, expect, test } from "bun:test";
import { splitAround } from "../src/lib/text";

describe("splitAround", () => {
  test("returns the text on both sides of the part", () => {
    expect(splitAround("Inspired by Kitchen.", "Kitchen")).toEqual({
      before: "Inspired by ",
      after: ".",
    });
  });

  test("returns nothing when the part is absent or empty", () => {
    expect(splitAround("Good pie.", "Kitchen")).toBeUndefined();
    expect(splitAround("Good pie.", "")).toBeUndefined();
  });
});
