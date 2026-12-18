# ARA 1525 · Calculadora de Pensión Alimenticia

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Equilibra la balanza del presupuesto familiar antes de cualquier conversación.

## Qué hace

Estima la pensión mensual a partir de ambos ingresos, gastos detallados del niño, tiempo de custodia y pagos directos, mostrando la estimación por gastos junto a la de porcentaje de ingresos.

Requiere solo el runtime TypeScript; cero dependencias, solo biblioteca estándar. El servidor escucha en 127.0.0.1:15250 y no hace peticiones externas.

![Interfaz](assets/print.png)

## Demo (determinista, datos ficticios)

```bash
./bin/ara1525 demo
./bin/ara1525 estimate exemplo/familia.json
```

![Gráfico generado por el propio código](assets/grafico.svg)

## Cómo ejecutarlo

```bash
make check
./bin/ara1525 serve   # http://127.0.0.1:15250
```

The web interface is complete in English, Portuguese and Spanish, with a visible EN/PT/ES selector, saved preference (localStorage) and English by default.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1525","porta":15250}`
- `GET /api/demo`
- `POST /api/estimate` with the JSON shape of `exemplo/familia.json`

## Pruebas

```bash
make check
```

Tests cover the core calculation, the three languages (same i18n key set in EN/PT/ES, selector, saved preference) and that the three READMEs exist and link each other. `make check` also diffs `assets/grafico.svg` against a fresh `grafico` run.

## Privacidad

Local and private by design: binds only to `127.0.0.1:15250`, no account, no cloud, no telemetry, no CDN. Your family and legal planning data never leaves your machine.

## Límites honestos

Esto es solo una estimación de planificación, no es asesoramiento legal ni un cálculo judicial. Las reglas, porcentajes y qué cuenta como ingreso varían por jurisdicción y caso; solo un juez, mediador o abogado calificado puede fijar o cambiar un monto real.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
