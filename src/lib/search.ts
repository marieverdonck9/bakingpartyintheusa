export interface SearchTerms {
  text: string;
  category: string;
}

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function matches(item: SearchTerms, query: SearchTerms): boolean {
  if (query.category !== "" && item.category !== query.category) return false;
  const haystack = normalize(item.text);
  return normalize(query.text)
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}
