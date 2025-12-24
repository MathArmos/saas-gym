# 🎯 GUIA TÉCNICO - PONTOS CRÍTICOS DO CÓDIGO

**Objetivo:** Documentar decisões técnicas e pontos críticos que devem ser explicados em code review com dev sênior.

---

## 📑 ÍNDICE

1. [Arquitetura e Providers](#1-arquitetura-e-providers)
2. [Autenticação (AuthContext)](#2-autenticação-authcontext)
3. [Cache Global (DataContext)](#3-cache-global-datacontext)
4. [Proteção de Rotas](#4-proteção-de-rotas)
5. [Validações](#5-validações)
6. [API Client (Axios)](#6-api-client-axios)
7. [Perguntas Frequentes](#7-perguntas-frequentes)

---

## 1. ARQUITETURA E PROVIDERS

### 🔴 DECISÃO CRÍTICA: Ordem dos Providers

**Código (index.tsx):**
```typescript
<AuthProvider>
  <DataProvider>
    <ThemeProvider>  
      <RouterProvider router={router} />
    </ThemeProvider>
  </DataProvider>
</AuthProvider>
```

**Por que essa ordem?**

1. **AuthProvider (mais externo)**
   - Autenticação é a camada base
   - Precisa estar disponível para todos os componentes
   - DataProvider depende de saber se usuário está autenticado

2. **DataProvider (meio)**
   - Carrega dados após verificar autenticação
   - Usa AuthContext internamente (se necessário)
   - ThemeProvider não depende de dados

3. **ThemeProvider (interno)**
   - Apenas UI/estilização
   - Não depende de auth ou data
   - Pode ser usado mesmo sem autenticação

4. **RouterProvider (mais interno)**
   - Consome todos os contexts acima
   - Renderiza componentes que usam auth, data e theme

**❌ O que acontece se inverter?**
- DataProvider antes de Auth → Tentaria carregar dados sem verificar autenticação
- RouterProvider antes de Theme → Componentes não teriam acesso ao tema

**✅ Alternativa válida:**
```typescript
// Se ThemeProvider não depender de nada
<ThemeProvider>
  <AuthProvider>
    <DataProvider>
      <RouterProvider />
    </DataProvider>
  </AuthProvider>
</ThemeProvider>
```

Um Provider em programação é um componente ou camada responsável por “fornecer” dados, serviços ou estado para outras partes da aplicação, sem que elas precisem saber como isso é criado ou gerenciado.

Pense nele como um distribuidor central de informações.

---

### 🔴 DECISÃO CRÍTICA: ProtectedRoute no Router

**Código:**
```typescript
{
  element: (
    <ProtectedRoute>
      <Layout />
    </ProtectedRoute>
  ),
  children: [
    { path: "/", element: <Home /> },
    { path: "/membros", element: <Members /> },
    // ... todas as rotas protegidas
  ]
}
```

**Por que envolver o Layout?**

✅ **Vantagens:**
- **DRY**: Protege todas as rotas filhas de uma vez
- **Performance**: Verifica autenticação 1 vez (não N vezes)
- **Manutenção**: Nova rota = automaticamente protegida
- **Consistência**: Impossível esquecer de proteger uma rota

❌ **Desvantagens:**
- Todas as rotas filhas são protegidas (sem exceções)

**Alternativa (proteção individual):**
```typescript
// Mais verboso, mas permite rotas públicas dentro do Layout
{ path: "/membros", element: <ProtectedRoute><Members /></ProtectedRoute> }
{ path: "/public", element: <PublicPage /> }
```

---

## 2. AUTENTICAÇÃO (AuthContext)

### 🔴 DECISÃO CRÍTICA: Mock vs Real Auth

**Código atual (mock):**
```typescript
const login = async (email: string, password: string) => {
  // Simula delay de API
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (email === 'admin@academia.example' && password === '123456') {
    const mockUser: User = { id: '1', name: 'Admin', email, role: 'admin' };
    const mockToken = 'mock-jwt-token-' + Date.now();
    localStorage.setItem('token', mockToken);
    localStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser);
  } else {
    throw new Error('Credenciais inválidas');
  }
};
```

**Por que mock?**
- ✅ Backend ainda não existe
- ✅ Permite desenvolver frontend independentemente
- ✅ Estrutura preparada para migração fácil
- ✅ Testes de UI funcionam sem backend

**Como migrar para auth real:**
```typescript
const login = async (email: string, password: string) => {
  const response = await api.post('/auth/login', { email, password });
  const { token, user } = response.data;
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
  setUser(user);
};
```

---

### 🔴 DECISÃO CRÍTICA: localStorage vs Cookies

**Código:**
```typescript
localStorage.setItem('token', mockToken);
localStorage.setItem('user', JSON.stringify(mockUser));
```

**Por que localStorage?**

✅ **Vantagens:**
- Simples de implementar
- Acessível via JavaScript
- Persiste entre reloads
- Funciona em SPA

⚠️ **Desvantagens:**
- Vulnerável a XSS (Cross-Site Scripting)
- Não é enviado automaticamente em requests
- Tamanho limitado (5-10MB)

**Alternativa: httpOnly Cookies**

✅ **Vantagens:**
- Mais seguro (não acessível via JavaScript)
- Enviado automaticamente em requests
- Protegido contra XSS

⚠️ **Desvantagens:**
- Vulnerável a CSRF (precisa de token CSRF)
- Mais complexo de implementar
- Requer configuração de CORS

**Recomendação:**
- **Desenvolvimento/MVP**: localStorage (mais simples)
- **Produção**: httpOnly cookies + CSRF token (mais seguro)

---

### 🔴 DECISÃO CRÍTICA: Custom Hook useAuth

**Código:**
```typescript
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
};
```

**Por que esse padrão?**

✅ **Vantagens:**
- **Type-safe**: TypeScript garante que context existe
- **Error handling**: Falha rápido com mensagem clara
- **DX**: Melhor experiência de desenvolvimento
- **Consistência**: Padrão usado em toda a aplicação

**Sem custom hook (problema):**
```typescript
// ❌ context pode ser undefined
const context = useContext(AuthContext);
context.login(); // 💥 Erro em runtime se usado fora do Provider
```

**Com custom hook (solução):**
```typescript
// ✅ TypeScript garante que context existe
const { login } = useAuth();
login(); // ✅ Seguro
```

---

## 3. CACHE GLOBAL (DataContext)

### 🔴 DECISÃO CRÍTICA: Cache Híbrido (Optimistic Update)

**Código:**
```typescript
const addPlano = async (plano: Plano) => {
  try {
    // 1. Atualiza cache local (UI instantânea)
    setPlanos(prev => [...prev, plano]);
    
    // 2. Salva no servidor
    await createPlano(plano);
    
    // 3. Recarrega do servidor (garante sincronização)
    await refreshPlanos();
  } catch (error) {
    // Reverte cache local em caso de erro
    await refreshPlanos();
    throw error;
  }
};
```

**Por que 3 passos?**

1. **Passo 1 (Optimistic Update)**
   - Atualiza UI imediatamente
   - Usuário vê mudança instantânea
   - Melhor UX (sem loading)

2. **Passo 2 (Persistência)**
   - Salva no servidor
   - Garante que dado não se perde

3. **Passo 3 (Sincronização)**
   - Recarrega do servidor
   - Garante que cache = servidor
   - Evita inconsistências (ex: servidor adiciona ID)

**Fluxo de erro:**
```
1. UI atualiza (plano aparece)
2. Request falha (servidor offline)
3. Cache reverte (plano desaparece)
4. Erro é lançado (usuário vê mensagem)
```

**Alternativa (sem optimistic update):**
```typescript
// Mais simples, mas UX pior (loading visível)
const addPlano = async (plano: Plano) => {
  await createPlano(plano);
  await refreshPlanos();
};
```

---

### 🔴 DECISÃO CRÍTICA: Promise.all para Performance

**Código:**
```typescript
const loadInitialData = async () => {
  const [planosData, membrosData] = await Promise.all([
    getPlanos(),
    getMembros()
  ]);
  setPlanos(planosData);
  setMembros(membrosData);
};
```

**Por que Promise.all?**

✅ **Paralelo (rápido):**
```
Request 1: getPlanos()    [====] 500ms
Request 2: getMembros()   [====] 500ms
Total: 500ms (simultâneo)
```

❌ **Sequencial (lento):**
```typescript
const planosData = await getPlanos();    // 500ms
const membrosData = await getMembros();  // 500ms
// Total: 1000ms (dobro do tempo!)
```

⚠️ **Trade-off:**
- Se 1 request falhar, ambos falham
- Não há dados parciais

**Alternativa (Promise.allSettled):**
```typescript
// Permite falhas parciais
const results = await Promise.allSettled([
  getPlanos(),
  getMembros()
]);

if (results[0].status === 'fulfilled') {
  setPlanos(results[0].value);
}
if (results[1].status === 'fulfilled') {
  setMembros(results[1].value);
}
```

---

### 🔴 DECISÃO CRÍTICA: Single Source of Truth

**Problema (antes):**
```typescript
// Members.tsx
const [planos, setPlanos] = useState([]);
useEffect(() => { loadPlanos(); }, []); // Request 1

// Payments.tsx
const [planos, setPlanos] = useState([]);
useEffect(() => { loadPlanos(); }, []); // Request 2 (duplicado!)

// Plan.tsx
const [planos, setPlanos] = useState([]);
useEffect(() => { loadPlanos(); }, []); // Request 3 (duplicado!)

// Total: 5 requests (3 planos + 2 membros)
```

**Solução (depois):**
```typescript
// DataContext carrega 1 vez
const [planos, setPlanos] = useState([]);
useEffect(() => { loadInitialData(); }, []); // Request 1 (único!)

// Todos os componentes usam o mesmo cache
const { planos } = useData(); // 0 requests extras!

// Total: 2 requests (1 planos + 1 membros)
// Redução: 60%!
```

**Benefícios:**
- ✅ Performance (menos requests)
- ✅ Consistência (todos veem os mesmos dados)
- ✅ Sincronização (atualizar 1 vez = atualiza todos)
- ✅ Navegação instantânea (dados já carregados)

---

## 4. PROTEÇÃO DE ROTAS

### 🔴 DECISÃO CRÍTICA: Navigate com replace

**Código:**
```typescript
if (!isAuthenticated) {
  return <Navigate to="/login" replace />;
}
```

**Por que `replace`?**

**Sem replace (problema):**
```
Histórico: [Home] → [Membros (bloqueado)] → [Login]
Usuário clica "voltar" → Volta para Membros (bloqueado de novo!)
```

**Com replace (solução):**
```
Histórico: [Home] → [Login] (Membros foi substituído)
Usuário clica "voltar" → Volta para Home (válido!)
```

✅ **Vantagens:**
- Melhor UX (não fica preso em loop)
- Mais seguro (não pode voltar para rota protegida)
- Histórico mais limpo

---

### 🔴 DECISÃO CRÍTICA: Role-Based Access Control (RBAC)

**Código:**
```typescript
if (requiredRole && user?.role !== requiredRole) {
  return <Navigate to="/membros" replace />;
}
```

**Como usar:**
```typescript
// Rota apenas para admins
<ProtectedRoute requiredRole="admin">
  <AdminPanel />
</ProtectedRoute>

// Rota para qualquer usuário autenticado
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

**Limitação atual:**
- Apenas 1 role por rota
- Não suporta múltiplos roles

**Melhoria futura:**
```typescript
interface ProtectedRouteProps {
  requiredRoles?: ('admin' | 'user' | 'manager')[];
}

if (requiredRoles && !requiredRoles.includes(user?.role)) {
  return <Navigate to="/membros" replace />;
}
```

---

## 5. VALIDAÇÕES

### 🔴 DECISÃO CRÍTICA: Validação Básica vs Robusta

**Código:**
```typescript
export const validarCPF = (cpf: string): boolean => {
  const cpfLimpo = cpf.replace(/\D/g, '');
  if (cpfLimpo.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpfLimpo)) return false; // 111.111.111-11
  return true;
};
```

**Por que não valida dígitos verificadores?**

**Estratégia em camadas:**

1. **Frontend (validação básica)**
   - Formato correto (11 dígitos)
   - Não é sequência repetida
   - Feedback imediato ao usuário
   - Performance leve

2. **Backend (validação completa)**
   - Dígitos verificadores
   - CPF duplicado no banco
   - Regras de negócio
   - Fonte da verdade

**Por que não usar biblioteca (Zod/Yup)?**
- ✅ Validação básica não precisa de biblioteca
- ✅ Menos dependências = bundle menor
- ✅ Backend usará Zod para validação robusta
- ✅ Mais controle sobre mensagens de erro

---

### 🔴 DECISÃO CRÍTICA: Formatação Automática

**Código:**
```typescript
export const formatarCPF = (cpf: string): string => {
  const cpfLimpo = cpf.replace(/\D/g, '');
  return cpfLimpo
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
};
```

**Como funciona:**
```
Input: "12345678901"
Passo 1: "123.45678901"
Passo 2: "123.456.78901"
Passo 3: "123.456.789-01"
```

**Por que 3 replaces?**
- Regex não tem lookbehind em todos browsers
- 3 replaces sequenciais é mais compatível
- Mais legível que regex complexa

**Alternativa (regex complexa):**
```typescript
// Menos compatível, mais difícil de entender
return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
```

---

## 6. API CLIENT (AXIOS)

### 🔴 DECISÃO CRÍTICA: Interceptors Comentados

**Código:**
```typescript
// TODO: Descomentar quando implementar auth
// api.interceptors.request.use((config) => {
//   const token = getToken();
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });
```

**Por que comentado?**
- Backend mock (JSON Server) não precisa de auth
- Estrutura preparada para backend real
- Evita erros desnecessários no desenvolvimento

**Como funciona interceptor:**

**Request Interceptor:**
```typescript
// Adiciona token em TODAS as requests automaticamente
api.get('/membros')  // → Authorization: Bearer <token>
api.post('/planos')  // → Authorization: Bearer <token>
```

**Response Interceptor:**
```typescript
// Trata erros 401 (não autenticado) globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redireciona para login automaticamente
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

**Benefício:**
- Não precisa adicionar token manualmente em cada request
- Tratamento de erro centralizado
- Código mais limpo

---

### 🔴 DECISÃO CRÍTICA: Tipagem com `any`

**Código atual:**
```typescript
export const createPlano = async (plano: any) => {
  const response = await api.post('/planos', plano);
  return response.data;
};
```

**Problema:**
- ⚠️ Perde type safety
- ⚠️ TypeScript não valida tipos
- ⚠️ Erros só aparecem em runtime

**Solução:**
```typescript
export const createPlano = async (plano: Plano): Promise<Plano> => {
  const response = await api.post<Plano>('/planos', plano);
  return response.data;
};
```

**Por que ainda usa `any`?**
- Temporário (MVP)
- Interfaces ainda não estão centralizadas
- TODO: Criar arquivo `types.ts` com todas as interfaces

---

## 7. PERGUNTAS FREQUENTES

### ❓ "Por que não usar React Query?"

**Resposta:**
- DataContext é suficiente para o escopo atual
- React Query adiciona complexidade
- Pode migrar depois se necessário

**Quando usar React Query:**
- Cache mais sofisticado (stale-while-revalidate)
- Paginação infinita
- Polling automático
- Retry automático

---

### ❓ "Por que não usar Redux?"

**Resposta:**
- Context API é suficiente para estado global simples
- Redux adiciona boilerplate
- Projeto não tem estado complexo o suficiente

**Quando usar Redux:**
- Estado global muito complexo
- Muitas ações assíncronas
- Time travel debugging necessário
- Middleware customizado

---

### ❓ "localStorage é seguro?"

**Resposta:**
- **Não** para tokens sensíveis (vulnerável a XSS)
- **Sim** para dados não sensíveis (preferências, tema)

**Mitigações:**
- Sanitizar todos os inputs (prevenir XSS)
- CSP headers (Content Security Policy)
- Tokens de curta duração (15min)
- Refresh tokens

**Alternativa mais segura:**
- httpOnly cookies (não acessível via JavaScript)
- CSRF token (prevenir CSRF)

---

### ❓ "Por que Promise.all e não Promise.allSettled?"

**Resposta:**
- `Promise.all`: Falha rápido (fail-fast)
- `Promise.allSettled`: Permite falhas parciais

**Quando usar cada um:**
- **Promise.all**: Quando TODOS os dados são necessários
- **Promise.allSettled**: Quando dados parciais são aceitáveis

---

## 📊 RESUMO - PRIORIDADE DE DISCUSSÃO

| Ponto | Prioridade | Por que discutir |
|-------|-----------|------------------|
| Ordem dos Providers | 🔴 Alta | Afeta toda a aplicação |
| Cache Híbrido | 🔴 Alta | Performance e UX |
| localStorage vs Cookies | 🔴 Alta | Segurança |
| Interceptors | 🟡 Média | Arquitetura |
| Promise.all | 🟡 Média | Performance |
| Navigate replace | 🟡 Média | UX |
| Tipagem any | 🟢 Baixa | Code quality |
| Validação básica | 🟢 Baixa | Estratégia |

---

## 🎯 PERGUNTAS PARA FAZER AO SÊNIOR

1. **"Prefere localStorage ou httpOnly cookies para tokens?"**
2. **"Quer implementar React Query ou manter Context API?"**
3. **"Promise.all ou Promise.allSettled para carregar dados?"**
4. **"Validação de CPF completa no frontend ou só backend?"**
5. **"Quer adicionar refresh token agora ou depois?"**
6. **"Centralizar interfaces em types.ts ou manter separadas?"**

---

**Última atualização:** Dezembro 2025  
**Versão:** 1.0.0
