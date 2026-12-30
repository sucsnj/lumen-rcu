# Project Status — Lúmen

- **Versão atual:** 0.1.0-alpha
- **Fase atual:** Fase 0 concluída (fundação)

## O que funciona
- Projeto Next.js (App Router) + TypeScript strict + Tailwind CSS inicializado.
- Exportação estática configurada (`output: 'export'`, imagens não otimizadas).
- Estrutura base de pastas criada (`src/app`, `src/components`, `src/db`, `src/lib`, `src/types`, `docs/adrs`).
- Página inicial placeholder do Lúmen com suporte a dark/light mode.
- Documentação de governança criada (AGENTS, CHANGELOG, ADR 001).

## Pendências / Próximo passo
- **Fase 1:** implementar camada de banco local SQLite com `sql.js` (WASM), persistência local, schema inicial e helpers de acesso.

## Roadmap de fases
- **Fase 0 — Fundação:** setup do projeto, export estático, estrutura e governança. (concluída)
- **Fase 1 — Banco local:** integrar `sql.js` (WASM), persistência local, migrations/schema e API de acesso.
- **Fase 2 — Modelagem de domínio:** entidades de rotina, alimentação, ciclos, crises, medicações e consultas.
- **Fase 3 — UI essencial:** telas de registro e visualização diária/semana com UX acolhedora.
- **Fase 4 — PWA:** manifesto, service worker, instalação e funcionamento offline.
- **Fase 5 — Insights locais:** resumos, filtros e correlações simples sobre os registros.
- **Fase 6 — Capacitor/Android:** empacotamento Android, ajustes de UX mobile e build.
