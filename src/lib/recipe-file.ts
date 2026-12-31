import { z } from "astro/zod";
import { format } from "prettier";
import { recipeSchema } from "./schema";

interface Problem {
  message: string;
  line?: number;
}

interface RecipeFile {
  text: string;
  problems: Problem[];
}

const syntaxError = z.object({
  message: z.string(),
  loc: z.object({ start: z.object({ line: z.number() }) }),
});

function describeSyntaxError(error: unknown): Problem {
  const { message, loc } = syntaxError.parse(error);
  const [reason = ""] = message.split(/\s*\(\d+:\d+\)/);
  return {
    message: `${reason}. Look at line ${loc.start.line} and the line above it for a missing comma, quote, or bracket.`,
    line: loc.start.line,
  };
}

function describePath(path: PropertyKey[]): string {
  return path
    .map((part) => (typeof part === "number" ? `#${part + 1}` : String(part)))
    .join(" > ");
}

function findProblems(text: string): Problem[] {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return [
      { message: "The file is not valid JSON. Look for two commas in a row." },
    ];
  }
  const { error } = recipeSchema.safeParse(data);
  return (error?.issues ?? []).map(({ path, message }) => ({
    message:
      path.length > 0 ? `In "${describePath(path)}": ${message}` : message,
  }));
}

export async function tidyRecipe(source: string): Promise<RecipeFile> {
  let text: string;
  try {
    text = await format(source, { parser: "json" });
  } catch (error) {
    return { text: source, problems: [describeSyntaxError(error)] };
  }
  return { text, problems: findProblems(text) };
}
