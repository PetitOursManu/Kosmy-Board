/* Ordre des instances dans la liste. */

/** « recent » : l'ordre donné par le serveur (dernière ouverture d'abord). « name » : de A à Z. */
export const SORTS = ["recent", "name"];

/**
 * Renvoie les instances dans l'ordre demandé, sans modifier la liste reçue.
 * De A à Z : par nom, sans tenir compte de la casse ni des accents, et « Kanby 2 » avant « Kanby 10 » ;
 * deux instances du même nom sont départagées par leur adresse.
 */
export function sortSpaces(spaces, sort, locale = "fr") {
  if (sort !== "name") return spaces;
  const c = new Intl.Collator(locale, { sensitivity: "base", numeric: true });
  return [...spaces].sort((a, b) => c.compare(a.name, b.name) || c.compare(a.base, b.base));
}
