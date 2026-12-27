/**
 * Normaliza texto para búsqueda tolerante a mayúsculas, acentos/diacríticos
 * y signos de puntuación (guiones, guiones bajos, puntos, espacios extra).
 */
export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("es")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/**
 * Comprueba si `haystack` coincide con `query` ignorando mayúsculas,
 * acentos/diacríticos y puntuación.
 */
export function matchesSearch(haystack: string, query: string): boolean {
  const trimmedQuery = query.trim();
  if (!trimmedQuery) return true;

  const normalizedQuery = normalizeSearchText(trimmedQuery);
  if (!normalizedQuery) {
    return haystack.toLocaleLowerCase("es").includes(trimmedQuery.toLocaleLowerCase("es"));
  }

  return normalizeSearchText(haystack).includes(normalizedQuery);
}
