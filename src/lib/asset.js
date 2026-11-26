// Resolves a path to a file in /public (e.g. "img/Raccoon.jpg") against Vite's base URL.
// Absolute URLs (http, data:, etc.) are returned untouched, so image paths stored in
// Firestore work whether they are relative ("img/x.jpg") or full URLs.
export function asset(path) {
  if (!path) return path;
  if (/^([a-z]+:)?\/\//i.test(path) || path.startsWith('data:')) return path;
  return import.meta.env.BASE_URL + path.replace(/^\.?\//, '');
}
