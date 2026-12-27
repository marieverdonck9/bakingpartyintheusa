import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { recipeSchema, siteSchema } from "./lib/schema";
import { recipeId } from "./lib/urls";

const recipes = defineCollection({
  loader: glob({
    base: "./src/content/recipes",
    pattern: "*/recipe.json",
    generateId: ({ entry }) => recipeId(entry),
  }),
  schema: recipeSchema,
});

const site = defineCollection({
  loader: glob({ base: "./src/content/site", pattern: "site.json" }),
  schema: siteSchema,
});

export const collections = { recipes, site };
