# SaaS de gestão de academias — Front-end

Front-end do SaaS de gestão de academias: painel com indicadores e metas, alunos, planos e modalidades, e pagamentos. Consome a API do repositório [saas-gym-backend](https://github.com/MathArmos/saas-gym-backend).

> **Status:** o cliente desistiu no meio do projeto, e o sistema nunca foi usado. Detalhes em [Status](#status).

## Telas

| Tela | O que faz | Dados |
|---|---|---|
| Login | Entrada do administrador da plataforma, que escolhe a academia | API |
| Início | Indicadores do mês, gráficos (Recharts) e metas da academia | API |
| Alunos | Cadastro, edição e cancelamento; o cadastro pode levar o cartão de crédito para a cobrança no Asaas | API |
| Planos | Planos e modalidades: cadastro, edição e arquivamento | API |
| Pagamentos | Lista, detalhes, histórico, baixa manual, cancelamento e reenvio da cobrança | API |
| Professores | Cadastro e edição na tela | Sem back-end: as funções da API são `TODO` e os dados não são gravados |
| Relatórios | Tipos de relatório e filtro por período, com o botão de gerar desativado | Não implementado |

## Arquitetura

```mermaid
flowchart LR
    U[Usuário] --> R[React Router]
    R --> P[Telas]
    P --> C[Contextos: sessão, academia, dados e tema]
    C --> A[src/axios.ts]
    A -->|REST com JWT| API[API do SaaS]
```

## Decisões técnicas

| Decisão | Motivo |
|---|---|
| Uma camada de chamadas à API (`src/axios.ts`) que converte os dados da API para o formato das telas | As telas não conhecem os nomes dos campos da API, e uma mudança no contrato fica num lugar só. |
| Contexto da academia selecionada (`TenantContext`) | O administrador da plataforma escolhe a academia uma vez, e todas as chamadas levam o `tenantId` dela. |
| Contexto de dados (`DataContext`) compartilhado por alunos, planos e pagamentos | As três telas usam os mesmos alunos, planos e modalidades, carregados uma vez. |
| styled-components com tema claro e escuro | Os estilos ficam junto de cada tela, e o tema troca sem recarregar a página. |

## Stack

React 19, Vite 7, TypeScript, React Router 7, styled-components, Axios, Recharts, React Toastify.

## Como rodar localmente

Pré-requisito: a [API](https://github.com/MathArmos/saas-gym-backend) rodando em `localhost:3000`, com o seed aplicado.

```bash
npm install
npm run dev          # http://localhost:5173
```

O front chama a API em `http://localhost:3000/api` (`src/axios.ts`). O seed da API cria o administrador `admin@academia.example` com a senha `Admin@123`.

## Build e qualidade

<!-- PENDENTE: atualizar se as correções da academia forem aprovadas -->
- `npm run build` roda `tsc -b` antes do Vite e hoje falha com 34 erros de tipo. O bundle sai com `npx vite build`, que não checa tipos.
- `npm run lint` roda o ESLint.
- O front-end não tem testes automatizados. Os testes do projeto estão na API.

## Status

- Projeto independente, de 11/2025 a 03/2026, para uma academia. O cliente desistiu no meio do projeto, e o sistema nunca foi usado.
- As telas de início, alunos, planos e pagamentos usam a API. Professores não tem back-end, e relatórios não foi implementado.
- O login entra sempre como administrador da plataforma; o login de administrador da academia existe na API, mas não no front.
- A academia, as pessoas e os dados deste repositório são fictícios.
- Este repositório é uma cópia do repositório de trabalho, com o histórico filtrado: saíram o mock de dados (`db.json`) e o nome real da academia.
- Usei o Claude Code no desenvolvimento; os commits feitos com ele têm o trailer `Co-Authored-By: Claude`.
