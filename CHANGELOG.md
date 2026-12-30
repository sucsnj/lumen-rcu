# Changelog

Todas as mudanças notáveis deste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/),
e este projeto adota versionamento semântico.

## [1.1.2] - 2026-12-30

### Corrigido
- Exportação de backup em `/ajustes`: no Android/Capacitor, o `.sqlite` é salvo em `Directory.Cache` (base64) e compartilhado via `@capacitor/share` (`Share.share` com URI), permitindo salvar em Downloads/Drive/WhatsApp; na Web/PWA mantém o download por `Blob` + `<a download>`.

### Adicionado
- Dependências `@capacitor/filesystem@^8.1.7` e `@capacitor/share@^8.0.4` (alinhadas ao Capacitor 8).
- Versão do app para `1.1.2`.

## [1.1.1] - 2026-12-30

### Adicionado
- `@capacitor/status-bar@8.0.6` e `StatusBarSync`: no ambiente nativo, `setOverlaysWebView({ overlay: false })` e sincronização da cor/estilo da barra de status com o tema (Light `#F1ECE6` + ícones escuros; Dark `#181617` + ícones claros).
- Utilitários `.pt-safe` / `.pb-safe` em `globals.css` com `env(safe-area-inset-top|bottom)`; `AppHeader` com fundo sólido `bg-bg` cobrindo a área da barra de status e `BottomNav` com fundo sólido `bg-surface` e padding inferior de gestos.
- `assets/icon-{only,foreground,background}.png` (1024×1024, gerados por `scripts/generate-android-icons.mjs`) e `@capacitor/assets` (`npx capacitor-assets generate --android`), gerando 48 recursos em `android/app/src/main/res/mipmap-*`, incluindo ícone adaptativo com fundo sálvia integral e foreground com margem de safe zone.
- Versão do app para `1.1.1`.

## [1.1.0] - 2026-12-29

### Adicionado
- Vitest 5.1.2 (`environment: 'node'`, alias `@/`), scripts `test`, `test:watch` e portão `check` (`npm test && npm run build`).
- Testes de integração em `src/db/__tests__/`: `dailyLogsRepo`, `mealLogsRepo`, `periodsAndMedsRepo`, `appointmentsRepo` e `backup` (exportar/importar `.sqlite` entre tabelas), com banco limpo em memória via `resetDbForTests()` no `beforeEach`.
- Extração das regras puras de agregação do relatório para `src/lib/reportMetrics.ts` e testes em `src/lib/__tests__/reportMetrics.test.ts` (período vazio sem `NaN`, médias/contagens e ordenação de gatilhos).

### Alterado
- `src/components/report/MedicalReport.tsx` passou a consumir `computeDailyStats`, `computeTopTriggerTags` e `overlapsRange` sem alteração visual.
- `@types/node` atualizado para `^22` e `package.json` com `"type": "module"` (elimina aviso do loader do Vitest).
- `AGENTS.md`: regra "Antes de concluir qualquer alteração futura, rode `npm run check`."
- Versão do app para `1.1.0`.

## [1.0.0] - 2026-12-29

### Adicionado
- PWA offline-first: `public/manifest.webmanifest` (nome, cores, `display: standalone`, ícones 192/512), ícones sálvia/creme em `public/icons/` (`icon.svg`, `icon-192.png`, `icon-512.png`, gerados por `scripts/generate-icons.mjs` sem dependências externas) e metadados `manifest`, `themeColor`, `appleWebApp` e `viewport-fit=cover` em `src/app/layout.tsx`.
- `public/sw.js`: pré-cache do shell de rotas, manifest, ícones e obrigatoriamente `/wasm/sql-wasm.wasm` + `/wasm/sql-wasm-browser.wasm`; cache-first para `/_next/static/`, `/wasm/` e `/icons/`; network-first com fallback nas rotas HTML; limpeza de caches antigos no `activate`.
- `ServiceWorkerRegister`: registro seguro do service worker apenas em produção e quando `'serviceWorker' in navigator`.
- Base Capacitor 8.7.2 (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`), `capacitor.config.ts` (`appId: app.lumen.rcu`, `webDir: out`, `server.androidScheme: https`), scripts `cap:sync` e `cap:open` e projeto nativo inicial em `android/` (`npx cap add android`).
- Versão do app para `1.0.0` (v1 pronta para uso pessoal).

## [0.6.0-alpha] - 2026-12-29

### Adicionado
- `/saude`: seção Consultas & Exames conectada ao `appointmentsRepo` com tipos segmentados (consulta/exame), data, título/médico, resultado/resumo e notas, histórico cronológico com editar/excluir e botão "Gerar relatório para consulta" (`AppointmentsSection`).
- `/relatorio`: Modo Médico/Relatório com janelas de 30/90 dias e resumo consolidado do SQLite local (status e períodos, medicações ativas, estatísticas do diário, últimas consultas/exames e top tags alimentares), botão "Imprimir / Salvar PDF" e regras `@media print` em `globals.css` para folha limpa.
- `/ajustes`: exportação de backup `.sqlite` (`lumen-backup-YYYY-MM-DD.sqlite`), importação com confirmação explícita e feedback, seletor de tema Claro/Escuro acessível e aviso sobre privacidade 100% local (`SettingsPanel`).
- Versão do app para `0.6.0-alpha`.

## [0.5.0-alpha] - 2026-12-29

### Adicionado
- `/alimentacao`: registro de refeições por data (seletor `<`/`>`), tipos (café/almoço/jantar/lanche), tags de gatilho pré-definidas + customizadas, observações, lista do dia e exclusão (`MealLogManager`).
- `/saude`: bloco de Status Atual & Períodos (crise/remissão/observação) com registro/edição/encerramento/exclusão e histórico (`PeriodsSection`).
- `/saude`: bloco de Medicações com formulário rápido, listas de Ativas/Finalizadas, alternar ativação e excluir (`MedicationsSection`).
- Badge sutil do status atual na Home (`StatusBadge`).
- Versão do app para `0.5.0-alpha`.

## [0.4.0-alpha] - 2026-12-29

### Adicionado
- `/diario`: formulário de Diário Rápido conectado ao `dailyLogsRepo` com seletor de data (sem datas futuras), contador de evacuações, escala de Bristol 1–7 com legenda, urgência, muco, sangue (0–3), dor/fadiga/estresse (0–10), menstruação, observações, salvar/excluir e histórico recente de 7 dias clicável.
- `/`: resumo do dia de hoje (métricas do registro ou convite "Registrar hoje") e total de dias registrados nos últimos 7 dias com atalhos.
- Helper de datas locais em `src/lib/date.ts`.
- Versão do app para `0.4.0-alpha`.

## [0.3.1-alpha] - 2026-12-29

### Alterado
- Tema claro suavizado (fundo areia/linho, superfícies off-white e bordas mais visíveis) para reduzir brilho/contraste excessivo.
- Layout responsivo: mobile mantém bottom nav fixa; desktop usa sidebar lateral fixa e conteúdo com `max-w-5xl`.
- Páginas-casca com grid responsivo em telas médias/grandes.
- Versão do app para `0.3.1-alpha`.

## [0.3.0-alpha] - 2026-12-29

### Adicionado
- Tema dark/light com variáveis CSS semânticas (paleta acolhedora sálvia/terracota) e suporte a `.dark`.
- `ThemeProvider`, `ThemeToggle` e script inline anti-flash com persistência em `localStorage`.
- App shell mobile-first: `AppHeader`, `BottomNav` fixa (5 abas) e `AppShell`.
- Páginas-casca: `/`, `/diario`, `/alimentacao`, `/saude`, `/ajustes`.
- Dependência `lucide-react` para ícones.

### Alterado
- `src/app/layout.tsx` e `src/app/globals.css` para o novo sistema visual e navegação.
- Versão do app para `0.3.0-alpha`.

## [0.2.0-alpha] - 2026-12-29

### Adicionado
- Dependências `sql.js` e `idb-keyval` e tipos `@types/sql.js`.
- Artefato WASM local em `public/wasm/sql-wasm.wasm` para carregamento offline/estático.
- Tipos de domínio em `src/types/domain.ts` (diário, refeições, períodos, medicações, consultas/exames).
- Schema SQL inicial (`src/db/schema.ts`) com tabelas, índices e versionamento (`meta`).
- Cliente SQLite (`src/db/client.ts`) com singleton, carregamento do WASM, persistência em IndexedDB e backup/import.
- Repositórios CRUD tipados em `src/db/repositories/` para todas as entidades.
- Script de verificação em memória `scripts/verify-db.mjs`.

## [0.1.0-alpha] - 2026-12-29

### Adicionado
- Fundação do projeto Next.js (App Router) com TypeScript strict e Tailwind CSS.
- Configuração de exportação estática (`output: 'export'`) com imagens não otimizadas.
- Estrutura base de pastas (`src/app`, `src/components`, `src/db`, `src/lib`, `src/types`, `docs/adrs`).
- Página inicial placeholder do Lúmen com suporte a dark/light mode.
- Documentação de governança: `AGENTS.md`, `PROJECT_STATUS.md`, `CHANGELOG.md`.
- ADR 001: decisão local-first com SQLite via WASM (`sql.js`).
