import { Glob } from "bun";
import { tidyRecipe } from "../src/lib/recipe-file";

const paths = await Array.fromAsync(
  new Glob("src/content/recipes/*/recipe.json").scan(),
);

for (const path of paths.sort()) {
  const source = await Bun.file(path).text();
  const { text, problems } = await tidyRecipe(source);
  if (text !== source) {
    await Bun.write(path, text);
    console.log(`Tidied ${path}`);
  }
  for (const { message, line } of problems) {
    process.exitCode = 1;
    console.log(
      process.env.GITHUB_ACTIONS
        ? `::error file=${path},line=${line ?? 1},title=Fix this recipe::${path}: ${message}`
        : `${path}: ${message}`,
    );
  }
}
