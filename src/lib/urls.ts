export function joinBase(base: string, path: string): string {
  return `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

export function recipeId(entry: string): string {
  const [folder = ""] = entry.split("/");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(folder)) {
    throw new Error(
      `Rename the recipe folder "${folder}" to lowercase words joined by hyphens`,
    );
  }
  return folder;
}

export function recipePath(id: string): string {
  return `recipes/${id}/`;
}

export function instagramUrl(handle: string): string {
  return `https://www.instagram.com/${handle}/`;
}
