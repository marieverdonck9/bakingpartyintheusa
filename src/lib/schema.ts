import { z } from "astro/zod";
import { maxYield, metricUnits, usUnits } from "./measure";

const text = z.string().trim().min(1, "This is empty. Add some text.");
const webUrl = z.url({ protocol: /^https?$/ });
const minutes = z.number().int().nonnegative();

const ingredient = z
  .strictObject({
    name: text,
    plural: text.optional(),
    count: z.number().positive().optional(),
    us: z
      .strictObject({ amount: z.number().positive(), unit: z.enum(usUnits) })
      .optional(),
    metric: z
      .strictObject({
        amount: z.number().positive(),
        unit: z.enum(metricUnits),
      })
      .optional(),
  })
  .refine(({ count, us, metric }) => count === undefined || !(us ?? metric), {
    error: "Use either a count or us and metric amounts",
  });

const recipeYield = z.strictObject({
  count: z.number().int().positive().max(maxYield),
  name: text,
  plural: text.optional(),
});

const ingredientGroup = z.strictObject({
  title: text.optional(),
  items: z.array(ingredient).nonempty(),
});

export const siteSchema = z.strictObject({
  title: text,
  tagline: text,
  intro: text,
  description: text,
  instagram: text
    .regex(/^[\w.]+$/, "Use the handle only, without @ or a link")
    .optional(),
  email: z.email().optional(),
  goatcounter: text
    .regex(/^[a-z0-9-]+$/, "Use the site code only, without the full link")
    .optional(),
});

export const recipeSchema = z
  .strictObject({
    title: text,
    description: text,
    category: text.toLowerCase(),
    date: z.coerce.date(),
    makes: recipeYield.optional(),
    time: z
      .strictObject({
        prep: minutes.optional(),
        bake: minutes.optional(),
        rest: minutes.optional(),
      })
      .default({}),
    ingredients: z.array(ingredientGroup).default([]),
    steps: z.array(text).default([]),
    notes: z.array(text).default([]),
    source: z.strictObject({ name: text, url: webUrl }).optional(),
    instagramPost: webUrl.optional(),
  })
  .refine(({ steps, source }) => steps.length > 0 || source !== undefined, {
    error: "A recipe needs steps, a source link, or both",
  });
