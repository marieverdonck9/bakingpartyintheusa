import type { ImageMetadata } from "astro";
import { comparePhotoPaths, parsePhotoPath } from "./photo-files";

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

const images = import.meta.glob<ImageMetadata>(
  "../content/recipes/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default" },
);

const unsupported = Object.keys(
  import.meta.glob(
    [
      "../content/recipes/*/*",
      "!../content/recipes/*/recipe.json",
      "!../content/recipes/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
    ],
    { query: "?url" },
  ),
);

if (unsupported.length > 0) {
  throw new Error(
    `Export these files as JPG, PNG, or WebP, or remove them: ${unsupported.join(", ")}`,
  );
}

export function getPhotos(recipeId: string, title: string): Photo[] {
  return Object.entries(images)
    .filter(([path]) => parsePhotoPath(path).recipeId === recipeId)
    .sort(([a], [b]) => comparePhotoPaths(a, b))
    .map(([, src], index) => ({
      src,
      alt: index === 0 ? title : `${title}, photo ${index + 1}`,
    }));
}
