interface RecipeTime {
  prep?: number | undefined;
  bake?: number | undefined;
  rest?: number | undefined;
}

export function totalMinutes({
  prep = 0,
  bake = 0,
  rest = 0,
}: RecipeTime): number {
  return prep + bake + rest;
}

export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours > 0 && `${hours} hr`, rest > 0 && `${rest} min`]
    .filter(Boolean)
    .join(" ");
}
