import assert from "node:assert/strict";
import { test } from "node:test";

import { sortSpaces } from "../public/js/sort.js";

const space = (name, base = `https://${name.toLowerCase().replace(/\W+/g, "-")}.fr`) => ({ name, base });
const names = (list) => list.map((s) => s.name);

test("« recent » garde l'ordre du serveur", () => {
  const list = [space("Tossy"), space("Kanby"), space("Crafty")];
  assert.equal(sortSpaces(list, "recent"), list);
  assert.equal(sortSpaces(list, "inconnu"), list);
});

test("de A à Z : sans tenir compte de la casse ni des accents, les nombres dans l'ordre", () => {
  const list = [space("tossy"), space("Kanby 10"), space("Écran"), space("Kanby 2"), space("crafty"), space("Dashy")];
  assert.deepEqual(names(sortSpaces(list, "name")), ["crafty", "Dashy", "Écran", "Kanby 2", "Kanby 10", "tossy"]);
});

test("de A à Z : deux instances du même nom sont départagées par leur adresse, la liste reçue n'est pas modifiée", () => {
  const list = [space("Kanby", "https://kanby.travail.fr"), space("Kanby", "https://kanby.maison.fr"), space("Calendy")];
  const sorted = sortSpaces(list, "name");
  assert.deepEqual(sorted.map((s) => s.base), ["https://calendy.fr", "https://kanby.maison.fr", "https://kanby.travail.fr"]);
  assert.deepEqual(names(list), ["Kanby", "Kanby", "Calendy"]);
});
