import { compute } from "./core.ts";
import { DEMO_INPUT } from "./demo.ts";
export function graficoSvg(): string {
  const r: any = compute(DEMO_INPUT);
  const bars: any[] = r.bars; const max = Math.max(...bars.map((b: any) => b.value), 1);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${90 + bars.length * 44}" font-family="sans-serif"><rect width="100%" height="100%" fill="#0b1220"/><text x="24" y="38" fill="#eef2f7" font-size="20" font-weight="bold">ARA 1525 · Child Support Calculator</text>`;
  bars.forEach((b: any, i: number) => { const y = 62 + i * 44; const wdt = Math.round(430 * b.value / max);
    s += `<text x="24" y="${y + 16}" fill="#cbd5e1" font-size="13">${b.label}</text><rect x="230" y="${y}" width="${wdt}" height="22" rx="7" fill="#60a5fa"/><text x="${240 + wdt}" y="${y + 16}" fill="#eef2f7" font-size="13">${b.value}</text>`; });
  return s + "</svg>\n";
}
