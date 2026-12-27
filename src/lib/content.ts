import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import { getPhotos, type Photo } from "./photos";

export interface Recipe {
  id: string;
  data: CollectionEntry<"recipes">["data"];
  photos: Photo[];
}

export async function getRecipes(): Promise<Recipe[]> {
  const entries = await getCollection("recipes");
  return entries
    .map(({ id, data }) => ({ id, data, photos: getPhotos(id, data.title) }))
    .sort(
      (a, b) =>
        b.data.date.getTime() - a.data.date.getTime() ||
        a.id.localeCompare(b.id),
    );
}

export async function getSite(): Promise<CollectionEntry<"site">["data"]> {
  const site = await getEntry("site", "site");
  if (!site) throw new Error("Missing src/content/site/site.json");
  return site.data;
}
