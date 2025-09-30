/**
 * Converte un testo in uno slug leggibile per l’URL
 * Esempio: "Millennium Falcon UCS!" → "millennium-falcon-ucs"
 */
export function slugify(text) {
  if (typeof text !== "string") return "";
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

/**
 * Codifica un ID numerico in formato base36
 * Esempio: 123 → "3f"
 */
export function encodeId(id) {
  return Number(id).toString(36);
}

/**
 * Estrae l'ID originale dallo slug completo
 * Esempio: "millennium-falcon-3f" → 123
 */
export function getIdFromSlug(slug) {
  const hash = slug.split("-").pop(); // prende l'ultima parte
  return parseInt(hash, 36);
}
