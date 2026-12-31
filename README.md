# Baking Party in the USA

Recipe website built with Astro, TypeScript, and plain CSS.

## Add a recipe

1. Create a folder in `src/content/recipes`. Its name becomes the URL, as in `apple-pie`.
2. Add a `recipe.json` file. Copy an existing one to start.
3. Drop photos into the same folder. See [Add photos](#add-photos).

```json
{
  "title": "Apple pie",
  "description": "A classic with a flaky crust.",
  "category": "pastries",
  "date": "2026-12-27",
  "makes": { "count": 8, "name": "slice", "plural": "slices" },
  "time": { "prep": 40, "rest": 60, "bake": 50 },
  "ingredients": [
    {
      "title": "Filling",
      "items": [
        { "name": "apple", "plural": "apples", "count": 6 },
        {
          "name": "sugar",
          "us": { "amount": 0.75, "unit": "cup" },
          "metric": { "amount": 150, "unit": "g" }
        },
        { "name": "cinnamon", "us": { "amount": 1, "unit": "tsp" } },
        { "name": "Flaky salt" }
      ]
    }
  ],
  "steps": ["Peel and slice the apples."],
  "notes": ["Best served warm."],
  "source": { "name": "Example Kitchen", "url": "https://example.com/pie" },
  "instagramPost": "https://www.instagram.com/p/example/"
}
```

Only `title`, `description`, `category`, and `date` are always required. Add `steps`, a `source`, or both. If the description contains the `source` name, that name becomes the link. Times are in minutes, and `0` hides a time. Any `category` text works, and the site filter lists every category in use. Check the spelling, because a typo creates a new category.

Ingredient amounts are numbers so visitors can change the servings and units.

- Use `count` for whole things such as eggs.
- Use `us` with `tsp`, `tbsp`, `cup`, `oz`, or `lb`, and `metric` with `g` or `ml`. With only one of them, both views show it.
- Write a third of a cup as `0.333` and two thirds as `0.667`.

## Fix a failed recipe

Every push tidies the recipes first. Indentation and extra commas are repaired and saved automatically, so pull before editing locally.

If a push still fails, open the failed run in the **Actions** tab. The error names the file, the line or field, and what to fix. The live site keeps its last working version until then.

## Add photos

Drop them into the recipe's folder. They appear on that recipe automatically.

```
src/content/recipes/apple-pie/
  recipe.json
  cover.jpg
  1.jpg
  2.jpg
```

- `cover` is the main photo. Without one, the first file by name is used.
- The other photos appear below the recipe, sorted by name.
- To change or remove a photo, replace or delete the file.
- Use JPG, PNG, or WebP. Export iPhone HEIC photos as JPG first.

## Edit the site text

Change `src/content/site/site.json`. It holds the title, tagline, intro, Instagram handle, contact email, and GoatCounter code.

Visitor numbers are at [bakingpartyintheusa.goatcounter.com](https://bakingpartyintheusa.goatcounter.com). Local visits are not counted.

## Develop

Requires [Bun](https://bun.sh).

| Command           | Purpose                         |
| ----------------- | ------------------------------- |
| `bun install`     | Install dependencies            |
| `bun run dev`     | Start the local site            |
| `bun run recipes` | Tidy and check the recipes      |
| `bun run check`   | Run lint, types, tests, a build |

## Deploy

In the GitHub repository, set **Settings > Pages > Source** to **GitHub Actions**. Every push to `main` then publishes the site.
