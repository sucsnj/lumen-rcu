# Project Status — Lúmen

- **Versão atual:** 0.2.0-alpha
- **Fase atual:** Fase 1 concluída (banco local)

## O que funciona
- Projeto Next.js (App Router) + TypeScript strict + Tailwind CSS, exportação estática (`output: 'export'`).
- Estrutura base de pastas (`src/app`, `src/components`, `src/db`, `src/lib`, `src/types`, `docs/adrs`).
- Página inicial placeholder do Lúmen com suporte a dark/light mode.
- Banco local SQLite via `sql.js` (WASM) em `src/db/` (client + schema + persistência IndexedDB).
- Repositórios CRUD tipados: daily logs, refeições, períodos, medicações, consultas/exames.
- Backup/export e import de bytes do banco (base para futura UI).
- Verificação de CRUD em memória via `scripts/verify-db.mjs` (passa).

## Pendências / Próximo passo
- **Fase 2:** UI base e tema dark/light feminino (layout, navegação, tokens visuais) sem lógica de negócio complexa.

## Roadmap de fases
- **Fase 0 — Fundação:** setup do projeto, export estático, estrutura e governança. (concluída)
- **Fase 1 — Banco local:** `sql.js` (WASM), persistência local, schema e repositórios CRUD. (concluída)
- **Fase 2 — UI base/tema:** layout, navegação e tema dark/light feminino.
- **Fase 3 — UI essencial:** telas de registro e visualização diária/semana com UX acolhedora.
- **Fase 4 — PWA:** manifesto, service worker, instalação e funcionamento offline.
- **Fase 5 — Insights locais:** resumos, filtros e correlações simples sobre os registros.
- **Fase 6 — Capacitor/Android:** empacotamento Android, ajustes de UX mobile e build.
