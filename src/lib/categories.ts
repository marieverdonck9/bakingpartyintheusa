export function categoryLabel(category: string): string {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

export function uniqueCategories(categories: string[]): string[] {
  return [...new Set(categories)].sort((a, b) => a.localeCompare(b, "en"));
}
