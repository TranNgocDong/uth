export const normalize = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("đ", "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
export function matches(query, ...items) {
  const haystack = normalize(items.join(" "));
  return normalize(query)
    .split(" ")
    .every((word) => haystack.includes(word));
}
