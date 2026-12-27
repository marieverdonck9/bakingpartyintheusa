interface PhotoFile {
  recipeId: string;
  name: string;
}

export function parsePhotoPath(path: string): PhotoFile {
  const [file = "", recipeId = ""] = path.split("/").reverse();
  return { recipeId, name: file.replace(/\.[^.]+$/, "").toLowerCase() };
}

export function comparePhotoPaths(a: string, b: string): number {
  const first = parsePhotoPath(a).name;
  const second = parsePhotoPath(b).name;
  return (
    Number(second === "cover") - Number(first === "cover") ||
    first.localeCompare(second, "en", { numeric: true })
  );
}
