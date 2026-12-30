# Project Status — Lúmen

- **Versão atual:** 0.5.0-alpha
- **Fase atual:** Fase 4 concluída (Alimentação, Períodos e Medicações)

## O que funciona
- Base Next.js + TS strict + Tailwind v4, exportação estática (`output: 'export'`).
- Banco local SQLite via `sql.js` (WASM) com persistência IndexedDB e repositórios CRUD.
- Tema dark/light suave, app shell responsivo (bottom nav mobile / sidebar desktop).
- `/diario`: registro rápido de `DailyLog` + histórico de 7 dias; `/`: resumo do dia e total de registros.
- `/alimentacao`: refeições por data, tipos, tags de gatilho (preset + customizadas), observações e exclusão.
- `/saude`: status atual e histórico de períodos (crise/remissão/observação) + medicações ativas/finalizadas com ativar/desativar e excluir.
- Badge sutil do status atual na Home.
- Verificação de banco (`scripts/verify-db.mjs`) e build estático passando.

## Pendências / Próximo passo
- **Fase 5:** Consultas & Exames, Modo Médico/PDF e Backup JSON/SQLite em `/ajustes`.

## Roadmap de fases
- **Fase 0 — Fundação:** setup, export estático, estrutura e governança. (concluída)
- **Fase 1 — Banco local:** `sql.js` (WASM), persistência, schema e CRUD. (concluída)
- **Fase 2 — UI base/tema:** layout, navegação e tema dark/light feminino. (concluída)
- **Fase 3 — Diário:** registro diário de sintomas/evacuações + resumo na Home. (concluída)
- **Fase 4 — Alimentação/Saúde:** refeições, gatilhos, períodos e medicações. (concluída)
- **Fase 5 — Consultas/PDF/Backup:** consultas, exames, modo médico e backup.
- **Fase 6 — Capacitor/Android:** empacotamento Android e ajustes mobile.
