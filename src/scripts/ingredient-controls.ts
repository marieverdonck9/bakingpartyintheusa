import {
  describeIngredient,
  nameFor,
  type Ingredient,
  type System,
  type Yield,
} from "../lib/measure";
import { loadSystem, saveSystem } from "./unit-preference";

const form = document.querySelector<HTMLFormElement>("[data-controls]");
const rows = [...document.querySelectorAll<HTMLElement>("[data-ingredient]")];
const scaledNote = document.querySelector<HTMLElement>("[data-scaled]");

function setText(root: ParentNode, selector: string, text: string): void {
  const element = root.querySelector(selector);
  if (element) element.textContent = text;
}

function renderIngredients(system: System, factor: number): void {
  for (const row of rows) {
    const ingredient = JSON.parse(row.dataset.ingredient ?? "{}") as Ingredient;
    const { amount, name } = describeIngredient(ingredient, system, factor);
    setText(row, "[data-amount]", amount);
    setText(row, "[data-name]", name);
  }
}

function setUpControls(form: HTMLFormElement): void {
  const makes = form.dataset.makes
    ? (JSON.parse(form.dataset.makes) as Yield)
    : undefined;
  const countInput = form.querySelector<HTMLInputElement>("[name=count]");
  const buttons = [
    ...form.querySelectorAll<HTMLButtonElement>("button[data-step]"),
  ];
  let count = makes?.count ?? 1;

  function render(): void {
    const system: System =
      new FormData(form).get("system") === "metric" ? "metric" : "us";
    if (countInput?.validity.valid) count = countInput.valueAsNumber;
    renderIngredients(system, makes ? count / makes.count : 1);
    if (makes) setText(form, "[data-yield-name]", nameFor(makes, count));
    if (scaledNote) scaledNote.hidden = count === makes?.count;
    for (const button of buttons) {
      const next = count + Number(button.dataset.step);
      button.disabled = next < 1 || next > Number(countInput?.max);
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (!countInput) return;
      countInput.valueAsNumber = count + Number(button.dataset.step);
      render();
    });
  }
  countInput?.addEventListener("change", () => {
    countInput.valueAsNumber = count;
  });
  form.addEventListener("input", render);
  form.addEventListener("change", (event) => {
    if (
      event.target instanceof HTMLInputElement &&
      event.target.name === "system"
    ) {
      saveSystem(event.target.value === "metric" ? "metric" : "us");
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
  window.addEventListener("pageshow", () => {
    const option = form.querySelector<HTMLInputElement>(
      `[name=system][value=${loadSystem()}]`,
    );
    if (option) option.checked = true;
    render();
  });
}

if (form) setUpControls(form);
