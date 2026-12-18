import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "../src/servidor.ts";
test("health, demo and POST endpoints", async () => {
  const srv = createServer(); await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const base = "http://127.0.0.1:" + srv.address().port;
  try {
    const h = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(h, {ok: true, agente: "ara1525", porta: 15250});
    const d = await (await fetch(base + "/api/demo")).json(); assert.ok(d.bars.length >= 3);
    const p = await fetch(base + "/api/estimate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(d.input)});
    assert.equal(p.status, 200);
    const home = await (await fetch(base + "/")).text(); assert.ok(home.includes('data-lang="es"'));
  } finally { srv.close(); }
});
