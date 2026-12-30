# Changelog

Todas as mudanças notáveis deste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/),
e este projeto adota versionamento semântico.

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
