import { createServer as httpServer } from "node:http";
import { compute } from "./core.ts";
import { DEMO_INPUT } from "./demo.ts";
import { PAGINA } from "./pagina.ts";
export const PORT = 15250;
function json(res: any, code: number, obj: any): void { res.writeHead(code, {"Content-Type": "application/json; charset=utf-8"}); res.end(JSON.stringify(obj)); }
export function createServer(): any {
  return httpServer((req: any, res: any) => {
    const url = req.url || "/";
    if (req.method === "GET" && url === "/") { res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"}); res.end(PAGINA); }
    else if (req.method === "GET" && url === "/api/health") json(res, 200, {ok: true, agente: "ara1525", porta: PORT});
    else if (req.method === "GET" && url === "/api/demo") json(res, 200, compute(DEMO_INPUT));
    else if (req.method === "POST" && url === "/api/estimate") {
      let body = ""; req.on("data", (c: any) => body += c);
      req.on("end", () => { try { json(res, 200, compute(JSON.parse(body || "{}"))); } catch (e: any) { json(res, 400, {error: String(e.message || e)}); } });
    } else json(res, 404, {error: "not found"});
  });
}
