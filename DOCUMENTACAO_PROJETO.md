# 📋 DOCUMENTAÇÃO TÉCNICA - ACADEMIA EXEMPLO ERP

**Versão:** 1.0.0  
**Data:** Dezembro 2025  
**Desenvolvedor:** Math Ramos  
**Stack:** React + TypeScript + Vite + JSON Server

---

## 📑 ÍNDICE

1. [Visão Geral](#visão-geral)
2. [Tecnologias](#tecnologias)
3. [Estrutura do Projeto](#estrutura-do-projeto)
4. [Módulos Implementados](#módulos-implementados)
5. [Sistema de Design](#sistema-de-design)
6. [Estado Global](#estado-global)
7. [Autenticação](#autenticação)
8. [Próximos Passos](#próximos-passos)

---

## 🎯 VISÃO GERAL

Sistema de gerenciamento completo para academias com foco em:
- Gestão de membros, planos e pagamentos
- Interface moderna e responsiva
- Arquitetura modular e escalável

### Status dos Módulos

| Módulo | Status | Funcionalidades |
|--------|--------|-----------------|
| **Dashboard** | ✅ 100% | Métricas, gráficos (Recharts), análise visual |
| **Membros** | ✅ 100% | CRUD completo, busca, filtros, arquivamento |
| **Planos** | ✅ 100% | Listagem, cadastro, visualização em cards |
| **Pagamentos** | ✅ 100% | CRUD, filtros, histórico, ações contextuais |
| **Treinadores** | ✅ 100% | CRUD completo, validações (CPF, CREF), busca |
| **Agendamentos** | ⏳ 0% | Não iniciado |
| **Relatórios** | ⏳ 0% | Não iniciado |

---

## 🛠️ TECNOLOGIAS

### Core
- React 19.2.0 + TypeScript 5.9.3
- Vite 7.2.2 (build tool)
- React Router DOM 7.9.6
- Recharts 2.15.0 (gráficos)

### Estilização
- Styled Components 6.1.19
- React Icons 5.5.0
- Poppins Font

### Backend
- Axios 1.13.2
- JSON Server (mock API - porta 3001)

### Scripts
```bash
npm run dev          # Vite (porta 5173)
npm run server       # JSON Server (porta 3001)
npm run dev:full     # Ambos simultaneamente
```

---

## 📁 ESTRUTURA DO PROJETO

```
src/
├── Assets/              # Fontes, ícones, imagens
├── Components/          # Componentes reutilizáveis
│   ├── Layout/         # Layout principal
│   ├── Sidebar/        # Menu lateral
│   ├── Modals/         # Modais reutilizáveis
│   └── ProtectedRoute/ # Proteção de rotas
├── contexts/           # Context API
│   ├── AuthContext     # Autenticação (mock)
│   ├── DataContext     # Estado global (planos/membros)
│   └── ThemeContext    # Tema (dark/light)
├── hooks/              # Custom hooks
├── Pages/              # Páginas da aplicação
│   ├── Home/          # ✅ Dashboard (métricas + gráficos)
│   ├── Members/       # ✅ Gestão de membros
│   ├── Plan/          # ✅ Gestão de planos
│   ├── Payments/      # ✅ Gestão de pagamentos
│   ├── Trainers/      # ✅ Gestão de treinadores
│   └── Login/         # ✅ Tela de login
├── utils/              # Funções utilitárias
│   └── validations.ts # ✅ Validações básicas
├── axios.ts            # Configuração API
├── uikit.ts            # Design System (45+ componentes)
└── index.tsx           # Entry point
```

---

### 5️⃣ Treinadores

**Funcionalidades:**
- CRUD completo (criar, editar, arquivar, excluir)
- Busca por nome, especialidade ou status
- Validações (CPF, email, telefone, CREF)
- Auto-formatação (CPF, telefone, CREF)
- Modais de criação e edição
- Confirmação de ações críticas

**Estrutura de Dados:**
```typescript
interface Treinador {
  id: string;
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  especialidade: string;    // Musculação
  cref: string;             // Ex: 123456-G/SP
  dataContratacao: string;
  status: 'ativo' | 'inativo' | 'arquivado';
}
```

**Validações:**
- CPF: 11 dígitos com formatação automática
- Email: formato válido
- Telefone: 10-11 dígitos com formatação
- CREF: mínimo 6 dígitos (formato: 123456-G/SP)
- Data de contratação: obrigatória

---

## 📦 MÓDULOS IMPLEMENTADOS

### 1️⃣ Membros

**Funcionalidades:**
- CRUD completo (criar, editar, arquivar, excluir)
- Busca por nome, plano ou status
- Validação de planos ativos
- Modais de criação e edição
- Confirmação de ações críticas
- ✅ Validações básicas (CPF, email, telefone, campos obrigatórios)
- ✅ Auto-formatação (CPF e telefone)

**Estrutura de Dados:**
```typescript
interface Member {
  id: string;
  idPlan: string;           // Referência ao plano
  name: string;
  cpf: string;
  phone: string;
  email: string;
  status: 'ativo' | 'inativo' | 'arquivado';
  // ... outros campos
}
```

---

### 2️⃣ Planos

**Funcionalidades:**
- Listagem em cards visuais
- Cadastro de novos planos
- Badge de status (Ativo/Inativo)
- Empty state quando não há planos
- Integração com DataContext (cache global)
- ✅ Validações básicas (campos obrigatórios, valores positivos)

**Estrutura de Dados:**
```typescript
interface Plano {
  id: string;
  nome: string;
  descricao: string;
  valorCentavos: string;    // Ex: "10990" = R$ 109,90
  intervalo: string;        // Mensal, Semestral, Anual
  ativo: string;            // "true" ou "false"
  categoria: string;
}
```

**⚠️ Melhorias Futuras:**
- Edição e exclusão de planos
- Converter `ativo` para boolean
- Converter `valorCentavos` para number

---

### 4️⃣ Dashboard

**Funcionalidades:**
- 4 cards de métricas principais:
  - Receita total do mês
  - Receita prevista
  - Assinaturas ativas
  - Taxa de inadimplência
- 6 gráficos interativos (Recharts):
  - Receita mensal (linha)
  - Status de pagamentos (pizza)
  - Comparativo mensal receita vs meta (barras)
  - Taxa de inadimplência ao longo do tempo (linha)
  - Membros por plano (barras)
  - Crescimento de membros (área)
- Loading states
- Empty states
- Responsivo
- Consome dados do DataContext (cache global)

**Estrutura de Dados:**
```typescript
interface Pagamento {
  id: string;
  membroId: string;
  planoId: string;
  valor: number;
  dataVencimento: string;
  dataPagamento?: string;
  status: 'pago' | 'pendente' | 'atrasado';
  metodoPagamento: string;
}
```

**Cálculos:**
- Receita total = soma pagamentos do mês com status "pago"
- Receita prevista = soma todos pagamentos do mês
- Assinaturas ativas = count membros com status "ativo"
- Taxa inadimplência = (atrasados / total) * 100

---

### 3️⃣ Pagamentos

**Funcionalidades:**
- Listagem com busca e filtros
- Ações contextuais (dropdown menu):
  - Marcar como pago
  - Reenviar cobrança
  - Cancelar cobrança
  - Ver detalhes
  - Ver histórico (timeline)
- Cálculo automático de dias de atraso
- Badges visuais de status

**Estrutura de Dados:**
```typescript
interface Pagamento {
  id: string;
  idMembro: string;
  idPlano: string;
  valor: string;
  dataVencimento: string;
  dataPagamento: string | null;
  status: 'pendente' | 'pago' | 'atrasado' | 'cancelado';
  historico: Array<{
    data: string;
    acao: string;
    usuario: string;
  }>;
}
```

---

## 🎨 SISTEMA DE DESIGN (UIKit)

O arquivo `uikit.ts` centraliza **45+ componentes reutilizáveis**:

### Principais Componentes

**Layout:**
- `MainContent`, `Container`, `TitlePage`, `ButtonContainer`

**Tabelas:**
- `TableHeader`, `TableRow`, `HeaderItem`, `DataItem`

**Ações:**
- `Button` (4 variantes, 3 tamanhos)
- `ActionButton`, `ActionsContainer`
- `DropdownMenu`, `DropdownButton`, `DropdownItem`

**Busca/Filtros:**
- `SearchContainer`, `SearchInput`, `FilterBar`, `FilterSelect`

**Modais:**
- `PopupOverlay`, `PopupContainer`, `PopupHeader`, `PopupBody`, `PopupFooter`

**Feedback:**
- `Badge` (5 variantes: success, warning, error, info, neutral)
- `Timeline` (para históricos visuais)
- `UserCard` (exibição de usuário logado)

**Validação de Formulários:**
- `FormField`, `FormLabel`, `FormInput`, `FormSelect`
- `ErrorMessage` (mensagens de erro)

**Temas:**
- `darkTheme` (padrão)
- `lightTheme`

---

## 🌐 ESTADO GLOBAL (DataContext)

### Problema Resolvido
Antes: Cada página carregava `planos`, `membros` e `pagamentos` independentemente
- Members → 1 request planos
- Payments → 1 request planos + 1 request membros + 1 request pagamentos
- Dashboard → 1 request planos + 1 request membros + 1 request pagamentos
- **Total: 8 requests** 😱

Depois: Cache global compartilhado
- **Total: 3 requests** (1 planos + 1 membros + 1 pagamentos) ⚡
- **Redução de 62%!**

### Como Funciona

```typescript
// DataContext carrega dados 1 vez ao abrir o app
const { planos, membros, pagamentos, loading } = useData();

// Funções CRUD com cache híbrido
addPlano(plano) {
  1. Atualiza cache local (UI instantânea)
  2. Salva no servidor
  3. Recarrega do servidor (garante sincronização)
}
```

### Benefícios
- ✅ Single source of truth
- ✅ Navegação instantânea (sem loading)
- ✅ Dados sempre sincronizados
- ✅ Performance melhorada

---

## 🔐 AUTENTICAÇÃO

### Status Atual
⏳ **Estrutura preparada** (aguardando backend real)

### O que está pronto:
- ✅ `AuthContext` com login/logout mock
- ✅ `ProtectedRoute` ativo (protege todas as rotas)
- ✅ Página de login estilizada
- ✅ Persistência em localStorage
- ✅ Exibição de usuário na sidebar
- ✅ Botão de logout funcional
- ✅ Interceptors preparados (comentados)

### Credenciais de Teste:
```
Email: admin@academia.example
Senha: 123456
```

### Quando implementar backend:
1. Substituir mock por API real
2. Descomentar interceptors do axios
3. Implementar refresh token
4. Adicionar validação JWT

**Guia completo:** `AUTH_IMPLEMENTATION_GUIDE.md`

---

## 🚀 PRÓXIMOS PASSOS

### ✅ Concluído

- [x] Corrigir bugs críticos
- [x] Estrutura de autenticação (mock)
- [x] Gerenciamento de estado global
- [x] Módulos: Dashboard, Members, Plan, Payments, Trainers
- [x] Validações básicas no frontend
- [x] Dashboard com gráficos (Recharts)

### 🔴 Prioridade ALTA

**5. Melhorias de UX**
- [ ] Toast notifications (react-toastify)
- [ ] Loading skeletons
- [ ] Tratamento de erros melhorado

**6. Edição/Exclusão de Planos**
- [ ] Modal de edição
- [ ] Confirmação de exclusão
- [ ] Validar se plano está em uso

### 🟡 Prioridade MÉDIA

**7. Completar Módulos**
- [ ] Treinadores (CRUD)
- [ ] Agendamentos (calendário)
- [ ] Relatórios (exportação PDF/Excel)

**8. Performance**
- [ ] Lazy loading de páginas
- [ ] Paginação nas tabelas
- [ ] Otimizar bundle size

### 🟢 Prioridade BAIXA

**9. Acessibilidade**
- [ ] ARIA labels
- [ ] Navegação por teclado
- [ ] Focus trap em modais

**10. Testes**
- [ ] Unit tests (Jest)
- [ ] Integration tests (RTL)
- [ ] E2E tests (Cypress)

**11. DevOps**
- [ ] CI/CD pipeline
- [ ] Docker
- [ ] Deploy (Vercel/Netlify)

---

## 📝 CONVENÇÕES

### Nomenclatura
- **Componentes:** PascalCase (`MemberForm.tsx`)
- **Arquivos:** camelCase (`axios.ts`)
- **Pastas:** PascalCase (`Members/`)
- **Variáveis:** camelCase (`nomeMembro`)

### Git Commits
```
feat: adiciona módulo de treinadores
fix: corrige bug no arquivamento
refactor: move TableRow para uikit
docs: atualiza documentação
```

### Estrutura de Componente
```typescript
// 1. Imports
// 2. Interfaces
// 3. Componente (estados → effects → handlers → render)
// 4. Export
```

---

## 📚 RECURSOS

### Documentação
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Styled Components](https://styled-components.com/)

### Bibliotecas Recomendadas
- **Validação Backend:** Zod (recomendado)
- **Formulários:** React Hook Form (opcional)
- **Datas:** date-fns
- **Gráficos:** Recharts
- **Notificações:** react-toastify

---

## ✅ VALIDAÇÕES

### Estratégia Implementada

**Frontend (Validação Básica):**
- Campos obrigatórios
- Formato básico (CPF 11 dígitos, email com @)
- Valores numéricos positivos
- Feedback visual imediato
- Auto-formatação (CPF e telefone)

**Backend (Validação Completa - A implementar):**
- Validação robusta com Zod
- Regras de negócio
- Verificações no banco (duplicados)
- Fonte da verdade

### Funções Disponíveis (utils/validations.ts)

```typescript
// Validações
validarCPF(cpf: string): boolean
validarEmail(email: string): boolean
validarTelefone(telefone: string): boolean
validarCREF(cref: string): boolean
validarValorPositivo(valor: string): boolean
validarCampoObrigatorio(valor: string, tamanhoMinimo?: number): boolean

// Formatação
formatarCPF(cpf: string): string
formatarTelefone(telefone: string): string
formatarCREF(cref: string): string
```

### Componentes de Validação (uikit.ts)

```typescript
<FormField>
  <FormLabel>Nome *</FormLabel>
  <FormInput hasError={!!errors.name} />
  {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
</FormField>
```

---

## 📞 CONTATO

**Desenvolvedor:** Math Ramos  
**Email:** dev@academia.example  
**GitHub:** [MathArmos/saas-gym](https://github.com/MathArmos/saas-gym)

---

**Última atualização:** Dezembro 2025  
**Versão:** 1.0.0
