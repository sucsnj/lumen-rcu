# AGENTS.md — Lúmen

**Lúmen** é um app web/PWA pessoal (futuro Android via Capacitor) para acompanhamento de rotina, alimentação, ciclos, crises, medicações e consultas relacionadas à Retocolite Ulcerativa (RCU).
Interface intuitiva e acolhedora (dark/light), voltada ao público feminino, com foco em privacidade local.

## Stack oficial
- Next.js (App Router, `output: 'export'` — sem SSR)
- TypeScript (`strict: true`)
- Tailwind CSS
- SQLite via WASM (`sql.js`) com persistência local (implementação na Fase 1)
- PWA e Capacitor (futuro)

## Proibições
- Zero uso de comandos PowerShell para escrever/editar arquivos (evita mojibake em UTF-8).
- Zero `any` no TypeScript.
- Zero SSR, API routes do Next.js ou dependências nativas de C++ (`better-sqlite3`, `sqlite3`, etc.).
- Zero overengineering: sem Supabase, sem PocketBase, sem autenticação na v1.

## Regra de trabalho para agentes
- Em toda tarefa futura, ler apenas `AGENTS.md`, `PROJECT_STATUS.md` e os arquivos estritamente necessários para a tarefa.
- Nunca varrer o repositório inteiro sem necessidade.
- Ao concluir uma fase, atualizar `PROJECT_STATUS.md` (máximo 80 linhas) e registrar mudanças no `CHANGELOG.md`.
- Não implementar funcionalidades fora do escopo da fase solicitada.
- Antes de concluir qualquer alteração futura, rode `npm run check`.
- Sempre dê uma sugestão de mensagem de commit ao finalizar.
- Atualize a versão do app sempre que for necessário.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
