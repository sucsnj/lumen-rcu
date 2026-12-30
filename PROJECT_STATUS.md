# Project Status — Lúmen

- **Versão atual:** 1.1.2 (v1 pronta para uso pessoal)
- **Fase atual:** Fase 7 concluída (Vitest + `npm run check`) + ajustes Android 1.1.2

## O que funciona
- Base Next.js + TS strict + Tailwind v4, exportação estática (`output: 'export'`).
- Banco local SQLite via `sql.js` (WASM) com persistência IndexedDB e repositórios CRUD.
- Tema dark/light suave, app shell responsivo (bottom nav mobile / sidebar desktop).
- `/diario`: registro rápido de `DailyLog` + histórico de 7 dias; `/`: resumo do dia e total de registros.
- `/alimentacao`: refeições por data, tipos, tags de gatilho (preset + customizadas), observações e exclusão.
- `/saude`: períodos, medicações ativas/finalizadas e Consultas & Exames com editar/excluir.
- `/relatorio`: relatório consolidado para consulta (30/90 dias), pronto para imprimir/PDF (`@media print`).
- `/ajustes`: exportar/importar backup `.sqlite` com confirmação, seletor de tema e aviso 100% local.
- PWA: manifest, ícones 192/512 + SVG, service worker offline-first com pré-cache dos `.wasm` e do shell.
- Capacitor 8.7.2 configurado (`app.lumen.rcu`, `webDir: out`, `androidScheme: https`) com `android/` inicializado.
- Android: `StatusBarSync` (overlay off + cor/estilo por tema), safe-area top/bottom no header/nav, ícones adaptativos em `android/app/src/main/res/mipmap-*` e exportação de backup via Share/Filesystem no nativo (Web mantém download por Blob).
- Testes Vitest (Node + `sql.js` em memória): repositórios, backup `.sqlite` e métricas puras do relatório (15 testes).
- Portão único `npm run check` (`npm test && npm run build`) antes de deploy ou `cap sync`.

## Próximos passos (fora da v1)
- Gerar APK/Android App Bundle quando houver Android Studio/SDK: `npm run cap:sync` e `npm run cap:open`.
- Ajustes finos de build Android e assinatura para distribuição pessoal.

## Roadmap de fases
- **Fase 0 — Fundação:** setup, export estático, estrutura e governança. (concluída)
- **Fase 1 — Banco local:** `sql.js` (WASM), persistência, schema e CRUD. (concluída)
- **Fase 2 — UI base/tema:** layout, navegação e tema dark/light feminino. (concluída)
- **Fase 3 — Diário:** registro diário de sintomas/evacuações + resumo na Home. (concluída)
- **Fase 4 — Alimentação/Saúde:** refeições, gatilhos, períodos e medicações. (concluída)
- **Fase 5 — Consultas/PDF/Backup:** consultas, exames, modo médico e backup local. (concluída)
- **Fase 6 — PWA & Capacitor/Android:** manifest, ícones, SW offline, base Android. (concluída)
- **Fase 7 — Testes Vitest:** integração do banco, backup e métricas do relatório + `npm run check`. (concluída)
