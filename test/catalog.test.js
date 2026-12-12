import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { sanitize } from "../public/js/catalog.js";

const raw = JSON.parse(readFileSync(new URL("../public/js/catalog-fallback.json", import.meta.url), "utf8"));

test("la copie de secours du catalogue est complète : aucune appli ignorée, chaque logo est embarqué", () => {
  const catalog = sanitize(raw);
  assert.ok(catalog);
  assert.deepEqual(catalog.apps.map((a) => a.id), raw.apps.map((a) => a.id));
  for (const a of catalog.apps) {
    // Un logo peut porter un numéro de version (« logos/kanby.png?v=2 »).
    assert.ok(existsSync(new URL(`../public/assets/${a.logo.split("?")[0]}`, import.meta.url)), `logo de ${a.id}`);
  }
});

test("Tossy est proposé à l'ajout, avec son admin à la racine", () => {
  const tossy = sanitize(raw).apps.find((a) => a.id === "tossy");
  assert.equal(tossy.name, "Tossy");
  assert.deepEqual(tossy.admin, { path: "/" });
  assert.ok(tossy.text.en.line);
});
