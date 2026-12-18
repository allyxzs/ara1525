import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";
test("page has trilingual selector, saved preference, english default", () => {
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1525-lang", "||'en'"]) assert.ok(PAGINA.includes(s), s);
});
test("i18n dictionaries have identical key sets", () => {
  const m = PAGINA.match(/\/\*I18N_START\*\/(.*)\/\*I18N_END\*\//s); assert.ok(m);
  const d = JSON.parse(m[1]); const keys = Object.keys(d.en).sort();
  assert.deepEqual(Object.keys(d.pt).sort(), keys); assert.deepEqual(Object.keys(d.es).sort(), keys);
  assert.ok(keys.length >= 20);
});
test("three READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    assert.ok(existsSync(f), f); const t = readFileSync(f, "utf8");
    for (const l of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"]) assert.ok(t.includes(l), f + " " + l);
  }
});
