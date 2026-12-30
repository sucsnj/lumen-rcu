# Project Status — Lúmen

- **Versão atual:** 0.6.0-alpha
- **Fase atual:** Fase 5 concluída (Consultas & Exames, Relatório/Modo Médico e Backup Local)

## O que funciona
- Base Next.js + TS strict + Tailwind v4, exportação estática (`output: 'export'`).
- Banco local SQLite via `sql.js` (WASM) com persistência IndexedDB e repositórios CRUD.
- Tema dark/light suave, app shell responsivo (bottom nav mobile / sidebar desktop).
- `/diario`: registro rápido de `DailyLog` + histórico de 7 dias; `/`: resumo do dia e total de registros.
- `/alimentacao`: refeições por data, tipos, tags de gatilho (preset + customizadas), observações e exclusão.
- `/saude`: períodos (crise/remissão/observação), medicações ativas/finalizadas e Consultas & Exames com editar/excluir.
- `/relatorio`: relatório consolidado para consulta (30/90 dias) do SQLite local, pronto para imprimir/PDF (`@media print`).
- `/ajustes`: exportar/importar backup `.sqlite` com confirmação, seletor de tema e aviso de dados 100% locais.
- Badge sutil do status atual na Home; verificação de banco e build estático passando.

## Pendências / Próximo passo
- **Fase 6:** PWA (manifest, ícones, service worker) & Empacotamento Capacitor Android.

## Roadmap de fases
- **Fase 0 — Fundação:** setup, export estático, estrutura e governança. (concluída)
- **Fase 1 — Banco local:** `sql.js` (WASM), persistência, schema e CRUD. (concluída)
- **Fase 2 — UI base/tema:** layout, navegação e tema dark/light feminino. (concluída)
- **Fase 3 — Diário:** registro diário de sintomas/evacuações + resumo na Home. (concluída)
- **Fase 4 — Alimentação/Saúde:** refeições, gatilhos, períodos e medicações. (concluída)
- **Fase 5 — Consultas/PDF/Backup:** consultas, exames, modo médico e backup local. (concluída)
- **Fase 6 — PWA & Capacitor/Android:** manifest, service worker, empacotamento e ajustes mobile.
