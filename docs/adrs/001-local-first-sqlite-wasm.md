# ADR 001 — Local-first com SQLite via WASM (sql.js)

- **Status:** Aceita
- **Data:** 2026-12-29

## Contexto
O Lúmen é um aplicativo de uso pessoal para acompanhamento de dados sensíveis de saúde (rotina, alimentação, ciclos, crises, medicações e consultas relacionadas à RCU). A v1 não requer compartilhamento, multiusuário ou sincronização em nuvem. O projeto precisa ser compatível com exportação estática (PWA) e empacotamento futuro com Capacitor para Android.

## Decisão
Adotar arquitetura **local-first**, sem servidor nem backend na v1:
- Banco de dados **SQLite executado em WebAssembly via `sql.js`** no cliente.
- Persistência local no dispositivo (ex.: IndexedDB/arquivo local via camada de storage), sem envio de dados para terceiros.
- Sem SSR e sem API routes do Next.js; build estático (`output: 'export'`).

Drivers nativos como `better-sqlite3`/`sqlite3` foram descartados por dependerem de binários C++ e serem incompatíveis com o alvo web/PWA/Capacitor.

## Consequências
**Positivas**
- Privacidade por padrão: dados de saúde permanecem no dispositivo.
- Funcionamento offline e baixo custo operacional (sem infraestrutura).
- Portabilidade: mesma base serve web/PWA e app Android (Capacitor).

**Negativas / Limites**
- Sem sincronização entre dispositivos na v1.
- Responsabilidade do app por persistência/exportação/backup local.
- `sql.js` roda em memória; é necessária uma camada explícita de persistência e cuidado com tamanho do banco.
