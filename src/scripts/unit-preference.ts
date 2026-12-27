import type { System } from "../lib/measure";

const key = "units";

export function loadSystem(): System {
  try {
    return localStorage.getItem(key) === "metric" ? "metric" : "us";
  } catch {
    return "us";
  }
}

export function saveSystem(system: System): void {
  try {
    localStorage.setItem(key, system);
  } catch {
    return;
  }
}
