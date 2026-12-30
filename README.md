# Lúmen

App pessoal local-first para acompanhar rotina, sintomas e bem-estar de quem vive com Retocolite Ulcerativa (RCU).

![Next.js](https://img.shields.io/badge/Next.js-16-111111?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![SQLite WASM](https://img.shields.io/badge/SQLite-sql.js_WASM-003B57?logo=sqlite&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor-Android-119EFF?logo=capacitor&logoColor=white)
![Vitest](https://img.shields.io/badge/Testes-Vitest-6E9F18?logo=vitest&logoColor=white)
![Licença](https://img.shields.io/badge/licen%C3%A7a-GPLv3-blue)

## O que é o Lúmen

O **Lúmen** é um app de acompanhamento pessoal, local-first, para registrar rotina, alimentação, gatilhos, ciclos, medicações, períodos de crise/remissão/observação, consultas e exames relacionados à Retocolite Ulcerativa (RCU). A interface é responsiva, com modo claro/escuro, pensada para uso no dia a dia com privacidade: os dados ficam no próprio aparelho.

> **Aviso importante:** o Lúmen não substitui acompanhamento médico, diagnóstico ou orientação profissional. Use os registros como apoio para suas consultas e decisões junto à equipe de saúde.

## Funcionalidades principais

| Módulo | Rota | O que faz |
| --- | --- | --- |
| Hoje | `/` | Mostra resumo do dia, total de registros recentes e status atual de crise/remissão/observação. |
| Diário | `/diario` | Registra sintomas e evacuações do dia (Bristol, urgência, sangue, muco, dor, fadiga, estresse, menstruação e observações) com histórico recente. |
| Alimentação | `/alimentacao` | Registra refeições por data, tipo de refeição, tags de gatilho (pré-definidas ou personalizadas) e observações. |
| Saúde | `/saude` | Acompanha períodos (crise/remissão/observação), medicações ativas/finalizadas e consultas/exames com editar/excluir. |
| Relatório | `/relatorio` | Gera resumo consolidado de 30/90 dias para consulta médica, pronto para imprimir/salvar em PDF. |
| Ajustes | `/ajustes` | Exporta/importa backup local `.sqlite`, permite escolher tema claro/escuro e reforça o aviso de privacidade local. |

## Stack técnica

| Camada | Tecnologia | Observação |
| --- | --- | --- |
| Framework | Next.js (App Router) | Exportação estática com `output: 'export'` (sem SSR/API routes). |
| Linguagem | TypeScript (`strict`) | Tipagem estrita, sem `any`. |
| UI | Tailwind CSS 4 | Interface responsiva mobile/desktop com tema claro/escuro. |
| Banco local | `sql.js` (SQLite WASM) + IndexedDB | Persistência local no navegador/app; funciona offline após carregar os assets. |
| Mobile | Capacitor (Android) | Empacotamento nativo com `webDir: out` e `androidScheme: https`. |
| Testes | Vitest | Testes de integração do banco/backup e métricas puras do relatório (`npm run check`). |
| PWA | Manifest + Service Worker | Instalação e uso offline-first, com pré-cache do shell e dos arquivos `.wasm`. |

## Como rodar localmente

### Pré-requisitos

- Node.js 20+ (recomendado: versão compatível com as dependências do projeto)
- npm
- Android Studio/SDK (opcional, apenas para gerar APK/Android App Bundle)

### Passos

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm run dev

# 3. Validar antes de concluir alterações (testes + build estático)
npm run check

# 4. Sincronizar build web com o projeto Android (Capacitor)
npm run cap:sync

# 5. Abrir o projeto Android no Android Studio
npm run cap:open
```

> O comando `npm run check` executa `vitest run && next build` e é o portão de validação do projeto.

### Backup local

Os dados ficam **100% no aparelho** (SQLite local via WASM + IndexedDB). Não há servidor, conta ou sincronização automática.

- **Exportar:** em `/ajustes`, toque em **Exportar backup (.sqlite)**. Na Web/PWA, o arquivo é baixado pelo navegador. No Android (Capacitor), o app usa a gaveta nativa de compartilhamento para você salvar em Downloads, Google Drive, WhatsApp etc.
- **Importar:** em `/ajustes`, selecione um arquivo `.sqlite` ou `.db`. O app pede confirmação antes de substituir os dados atuais e recarrega após a restauração.
- **Recomendação:** faça backup antes de trocar de aparelho, limpar dados do navegador ou reinstalar o app.

## Arquitetura e governança

O Lúmen segue um modelo **local-first**: a interface roda como app web estático e o banco SQLite é executado no cliente via WASM, com persistência local. Isso reduz dependência de backend e mantém os registros sob controle da pessoa usuária.

Documentos internos:

- [AGENTS.md](./AGENTS.md) — regras de trabalho, stack e proibições do projeto.
- [PROJECT_STATUS.md](./PROJECT_STATUS.md) — estado atual, o que funciona e próximos passos.
- [CHANGELOG.md](./CHANGELOG.md) — histórico de mudanças por versão.
- [docs/adrs/](./docs/adrs/) — decisões arquiteturais (ADRs).

## Contribuições e fluxo de desenvolvimento

O desenvolvimento do Lúmen é conduzido por **Carlos**, com apoio de arquitetura e revisão de prompts via **Gemini**, e implementação modular executada por **agentes de código** seguindo as regras do [AGENTS.md](./AGENTS.md) (sem uso de PowerShell para escrita de arquivos, escopo fechado por fase e validação obrigatória com `npm run check`).

Para contribuir:

1. Faça um fork do repositório.
2. Crie uma branch para sua mudança.
3. Implemente a alteração com escopo claro.
4. Rode `npm run check` e garanta que testes e build passam.
5. Abra um Pull Request descrevendo o que mudou e como validar.

## Licença

Este projeto está licenciado sob a [GNU General Public License v3.0](./LICENSE).
