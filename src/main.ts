import { readFileSync } from "node:fs";
import { compute } from "./core.ts";
import { DEMO_INPUT } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { createServer, PORT } from "./servidor.ts";
const cmd = process.argv[2] || "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1525 1.0.0");
else if (cmd === "demo") console.log(JSON.stringify(compute(DEMO_INPUT), null, 2));
else if (cmd === "estimate") {
  const file = process.argv[3]; if (!file) { console.error("usage: ara1525 estimate <file.json>"); process.exit(2); }
  console.log(JSON.stringify(compute(JSON.parse(readFileSync(file, "utf8"))), null, 2));
} else if (cmd === "grafico") process.stdout.write(graficoSvg());
else if (cmd === "serve") { createServer().listen(PORT, "127.0.0.1", () => console.log("ARA 1525 http://127.0.0.1:" + PORT)); }
else { console.error("commands: demo | estimate <file.json> | grafico | serve | --version"); process.exit(2); }
