import { matches, type SearchTerms } from "../lib/search";

const form = document.querySelector<HTMLFormElement>("[data-filter]");
const empty = document.querySelector<HTMLElement>("[data-empty]");
const items = [...document.querySelectorAll<HTMLElement>("[data-recipe]")];

function readField(data: FormData, name: keyof SearchTerms): string {
  const value = data.get(name);
  return typeof value === "string" ? value : "";
}

function applyFilter(form: HTMLFormElement): void {
  const data = new FormData(form);
  const query: SearchTerms = {
    text: readField(data, "text"),
    category: readField(data, "category"),
  };
  for (const item of items) {
    const { text = "", category = "" } = item.dataset;
    item.hidden = !matches({ text, category }, query);
  }
  if (empty) empty.hidden = items.some((item) => !item.hidden);
}

if (form) {
  form.addEventListener("input", () => {
    applyFilter(form);
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
  window.addEventListener("pageshow", () => {
    applyFilter(form);
  });
}
