# Project Status — Lúmen

- **Versão atual:** 0.4.0-alpha
- **Fase atual:** Fase 3 concluída (Diário rápido e resumo da Home)

## O que funciona
- Base Next.js + TS strict + Tailwind v4, exportação estática (`output: 'export'`).
- Banco local SQLite via `sql.js` (WASM) com persistência IndexedDB e repositórios CRUD.
- Tema dark/light suave com tokens semânticos, persistência e script anti-flash.
- App shell responsivo: mobile com bottom nav; desktop com sidebar lateral e `max-w-5xl`.
- `/diario`: formulário rápido de `DailyLog` (data com navegação, evacuações, Bristol 1–7, urgência, muco, sangue, dor/fadiga/estresse, menstruação, notas), salvar/excluir e histórico dos últimos 7 dias clicável.
- `/`: resumo real do dia de hoje (card de registro do dia ou convite "Registrar hoje") e total de dias registrados nos últimos 7 dias.
- Verificação de banco (`scripts/verify-db.mjs`) e build estático passando.

## Pendências / Próximo passo
- **Fase 4:** Alimentação (refeições e gatilhos), Períodos (crise/remissão) e Medicações.

## Roadmap de fases
- **Fase 0 — Fundação:** setup, export estático, estrutura e governança. (concluída)
- **Fase 1 — Banco local:** `sql.js` (WASM), persistência, schema e CRUD. (concluída)
- **Fase 2 — UI base/tema:** layout, navegação e tema dark/light feminino. (concluída)
- **Fase 3 — Diário:** registro diário de sintomas/evacuações + resumo na Home. (concluída)
- **Fase 4 — Alimentação/Saúde:** refeições, gatilhos, períodos, medicações, consultas/exames.
- **Fase 5 — PWA:** manifesto, service worker, instalação e offline.
- **Fase 6 — Capacitor/Android:** empacotamento Android e ajustes mobile.
