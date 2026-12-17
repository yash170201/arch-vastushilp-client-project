// Helpers for project objects returned by the API.
import { safeUrl } from "./security";

// Image URLs from the API are checked so only web addresses are ever used.
export function sortImages(project) {
  return [...(project?.images || [])]
    .map((item) => ({ ...item, image: safeUrl(item.image) }))
    .filter((item) => item.image)
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
}

export function getCoverImage(project) {
  return sortImages(project)[0]?.image || safeUrl(project?.image) || null;
}

// The API sends a readable `category_label` ("Interior Design") alongside the
// code (`interior`); fall back to the code for older responses.
export function getCategoryLabel(project) {
  return project?.category_label || project?.category || "";
}
