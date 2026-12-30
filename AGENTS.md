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
