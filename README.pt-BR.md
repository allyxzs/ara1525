# ARA 1525 · Calculadora de Pensão Alimentícia

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Equilibre a balança do orçamento familiar antes de qualquer conversa.

## O que faz

Estima a pensão mensal a partir das duas rendas, despesas detalhadas da criança, tempo de guarda e pagamentos diretos, mostrando a estimativa por despesas ao lado da estimativa por percentual da renda.

Requer apenas o runtime TypeScript; zero dependências, só biblioteca padrão. O servidor escuta em 127.0.0.1:15250 e não faz requisições externas.

![Interface](assets/print.png)

## Demo (determinística, dados fictícios)

```bash
./bin/ara1525 demo
./bin/ara1525 estimate exemplo/familia.json
```

![Gráfico gerado pelo próprio código](assets/grafico.svg)

## Como rodar

```bash
make check
./bin/ara1525 serve   # http://127.0.0.1:15250
```

The web interface is complete in English, Portuguese and Spanish, with a visible EN/PT/ES selector, saved preference (localStorage) and English by default.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1525","porta":15250}`
- `GET /api/demo`
- `POST /api/estimate` with the JSON shape of `exemplo/familia.json`

## Testes

```bash
make check
```

Tests cover the core calculation, the three languages (same i18n key set in EN/PT/ES, selector, saved preference) and that the three READMEs exist and link each other. `make check` also diffs `assets/grafico.svg` against a fresh `grafico` run.

## Privacidade

Local and private by design: binds only to `127.0.0.1:15250`, no account, no cloud, no telemetry, no CDN. Your family and legal planning data never leaves your machine.

## Limites honestos

Isto é apenas uma estimativa de planejamento, não é aconselhamento jurídico nem cálculo judicial. Regras, percentuais e o que conta como renda variam por jurisdição e por caso; só juiz, mediador ou advogado qualificado pode fixar ou alterar um valor real.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
