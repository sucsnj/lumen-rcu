# Project Status — Lúmen

- **Versão atual:** 0.3.1-alpha
- **Fase atual:** Fase 2 concluída (UI base e tema)

## O que funciona
- Base Next.js + TS strict + Tailwind v4, exportação estática (`output: 'export'`).
- Banco local SQLite via `sql.js` (WASM) com persistência IndexedDB e repositórios CRUD.
- Tema dark/light com tokens semânticos (sálvia/terracota), persistência em `localStorage` e script anti-flash.
- Tema claro suavizado (areia/linho) com bordas mais legíveis; dark preservado.
- App shell responsivo: mobile com bottom nav; desktop com sidebar lateral e conteúdo em `max-w-5xl`.
- Páginas-casca: Hoje, Diário, Alimentação, Saúde, Ajustes (cards em grid no desktop).
- Verificação de banco (`scripts/verify-db.mjs`) e build estático passando.

## Pendências / Próximo passo
- **Fase 3:** Diário rápido de sintomas (formulário, salvar no banco local e listagem do dia).

## Roadmap de fases
- **Fase 0 — Fundação:** setup, export estático, estrutura e governança. (concluída)
- **Fase 1 — Banco local:** `sql.js` (WASM), persistência, schema e CRUD. (concluída)
- **Fase 2 — UI base/tema:** layout, navegação e tema dark/light feminino. (concluída)
- **Fase 3 — Diário:** registro diário de sintomas/evacuações com persistência local.
- **Fase 4 — Alimentação/Saúde:** refeições, períodos, medicações, consultas/exames.
- **Fase 5 — PWA:** manifesto, service worker, instalação e offline.
- **Fase 6 — Capacitor/Android:** empacotamento Android e ajustes mobile.
