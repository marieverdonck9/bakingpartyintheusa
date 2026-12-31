export const usUnits = ["tsp", "tbsp", "cup", "oz", "lb"] as const;
export const metricUnits = ["g", "ml"] as const;
export const maxYield = 999;

export type System = "us" | "metric";

interface Quantity<Unit extends string> {
  amount: number;
  unit: Unit;
}

interface Countable {
  name: string;
  plural?: string | undefined;
}

export interface Yield extends Countable {
  count: number;
}

export interface Ingredient extends Countable {
  count?: number | undefined;
  us?: Quantity<(typeof usUnits)[number]> | undefined;
  metric?: Quantity<(typeof metricUnits)[number]> | undefined;
}

interface IngredientText {
  amount: string;
  name: string;
}

const glyphs: [number, string][] = [
  [0, ""],
  [1 / 8, "⅛"],
  [1 / 4, "¼"],
  [1 / 3, "⅓"],
  [1 / 2, "½"],
  [2 / 3, "⅔"],
  [3 / 4, "¾"],
];

const halves = [0, 1 / 2];
const quarters = [0, 1 / 4, 1 / 2, 3 / 4];
const eighths = [0, 1 / 8, 1 / 4, 1 / 2, 3 / 4];
const cupFractions = [0, 1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4];

const teaspoonsPerTablespoon = 3;
const tablespoonsPerCup = 16;
const teaspoonsPerCup = teaspoonsPerTablespoon * tablespoonsPerCup;
const cupTolerance = 0.03;
const tablespoonTolerance = 1 / 16;

function candidates(value: number, fractions: number[]): number[] {
  const whole = Math.floor(value);
  return [...fractions.map((fraction) => whole + fraction), whole + 1];
}

function nearest(value: number, fractions: number[]): number {
  const options = candidates(value, fractions).filter((option) => option > 0);
  return options.reduce((best, option) =>
    Math.abs(option - value) < Math.abs(best - value) ? option : best,
  );
}

function formatFraction(value: number): string {
  const whole = Math.floor(value);
  const fraction = value - whole;
  const [, glyph] = glyphs.reduce((best, entry) =>
    Math.abs(entry[0] - fraction) < Math.abs(best[0] - fraction) ? entry : best,
  );
  return `${whole > 0 ? whole : ""}${glyph}`;
}

function withUnit(value: number, unit: string): string {
  const label = unit === "cup" && value > 1 ? "cups" : unit;
  return `${formatFraction(value)} ${label}`;
}

function isClose(rounded: number, exact: number, tolerance: number): boolean {
  return Math.abs(rounded - exact) / exact <= tolerance;
}

function formatCupsAndTablespoons(cups: number): string {
  const base = Math.max(
    ...candidates(cups, cupFractions).filter((option) => option <= cups),
  );
  const tablespoons = Math.round((cups - base) * tablespoonsPerCup);
  return tablespoons === 0
    ? withUnit(base, "cup")
    : `${withUnit(base, "cup")} + ${withUnit(tablespoons, "tbsp")}`;
}

function formatSpoonsAndCups(teaspoons: number): string {
  const cups = teaspoons / teaspoonsPerCup;
  const roundedCups = nearest(cups, cupFractions);
  if (isClose(roundedCups, cups, cupTolerance)) {
    return withUnit(roundedCups, "cup");
  }
  if (cups > 1 / 2) return formatCupsAndTablespoons(cups);
  const tablespoons = nearest(teaspoons / teaspoonsPerTablespoon, halves);
  if (
    teaspoons >= teaspoonsPerTablespoon &&
    isClose(
      tablespoons * teaspoonsPerTablespoon,
      teaspoons,
      tablespoonTolerance,
    )
  ) {
    return withUnit(tablespoons, "tbsp");
  }
  return withUnit(nearest(teaspoons, eighths), "tsp");
}

function formatUs({ amount, unit }: NonNullable<Ingredient["us"]>): string {
  switch (unit) {
    case "tsp":
      return formatSpoonsAndCups(amount);
    case "tbsp":
      return formatSpoonsAndCups(amount * teaspoonsPerTablespoon);
    case "cup":
      return formatSpoonsAndCups(amount * teaspoonsPerCup);
    case "oz":
    case "lb":
      return withUnit(nearest(amount, quarters), unit);
  }
}

function formatMetric({
  amount,
  unit,
}: NonNullable<Ingredient["metric"]>): string {
  const rounded =
    amount < 10
      ? Math.max(0.5, Math.round(amount * 2) / 2)
      : Math.round(amount);
  return `${rounded} ${unit}`;
}

export function nameFor({ name, plural }: Countable, count: number): string {
  return count > 1 ? (plural ?? name) : name;
}

export function formatYield(makes: Yield): string {
  return `${makes.count} ${nameFor(makes, makes.count)}`;
}

export function describeIngredient(
  ingredient: Ingredient,
  system: System,
  factor: number,
): IngredientText {
  const { name, count, us, metric } = ingredient;
  if (count !== undefined) {
    const rounded = nearest(count * factor, halves);
    return {
      amount: formatFraction(rounded),
      name: nameFor(ingredient, rounded),
    };
  }
  if (metric && (system === "metric" || !us)) {
    return {
      amount: formatMetric({ ...metric, amount: metric.amount * factor }),
      name,
    };
  }
  return {
    amount: us ? formatUs({ ...us, amount: us.amount * factor }) : "",
    name,
  };
}
