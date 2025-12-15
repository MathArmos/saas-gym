# 🧪 GUIA DE TESTE - AUTENTICAÇÃO

## 📋 OBJETIVO

Testar a estrutura de autenticação preparada e simular o fluxo completo antes de implementar o backend real.

---

## 🎯 CENÁRIO 1: Testar Estrutura Auth-Ready (AGORA)

### Verificar Arquivos Criados

```bash
# Verificar se todos os arquivos foram criados
ls src/contexts/AuthContext.tsx
ls src/hooks/useAuth.ts
ls src/utils/auth.ts
ls src/Components/ProtectedRoute.tsx
ls AUTH_IMPLEMENTATION_GUIDE.md
```

### Testar Imports

Crie um arquivo de teste temporário:

```typescript
// src/test-auth.tsx (arquivo temporário)
import { useAuth } from './hooks/useAuth';
import { getToken, setToken } from './utils/auth';
import ProtectedRoute from './Components/ProtectedRoute';

console.log('✅ Todos os imports funcionando!');
```

Execute:
```bash
npm run dev
# Abra o console do navegador
# Deve aparecer: "✅ Todos os imports funcionando!"
```

---

## 🎯 CENÁRIO 2: Simular Auth com Mock (TESTE RÁPIDO)

### Passo 1: Criar Mock de Login

Edite temporariamente `src/contexts/AuthContext.tsx`:

```typescript
// Adicione dentro do AuthProvider, antes do return

// 🧪 MOCK TEMPORÁRIO - Remover depois
useEffect(() => {
  // Simula usuário logado após 2 segundos
  setTimeout(() => {
    const mockUser: User = {
      id: '1',
      name: 'Math Ramos (TESTE)',
      email: 'test@academia.example',
      role: 'admin'
    };
    setUser(mockUser);
    console.log('🧪 Mock: Usuário logado', mockUser);
  }, 2000);
}, []);
```

### Passo 2: Exibir Usuário na Sidebar

Edite `src/Components/Sidebar/index.tsx`:

```typescript
import { useAuth } from '../../hooks/useAuth';

function Sidebar() {
  const { user, isAuthenticated } = useAuth();
  
  return (
    <SideBarContainer>
      <Logo>
        {/* ... logo existente ... */}
      </Logo>

      {/* 🧪 TESTE: Exibir usuário */}
      {isAuthenticated && (
        <div style={{ 
          padding: '16px', 
          background: '#2a2a2a', 
          borderRadius: '8px',
          margin: '16px'
        }}>
          <p style={{ fontSize: '12px', color: '#888' }}>Logado como:</p>
          <p style={{ fontSize: '14px', fontWeight: 'bold' }}>{user?.name}</p>
          <p style={{ fontSize: '12px', color: '#888' }}>{user?.email}</p>
        </div>
      )}

      {/* ... resto do código ... */}
    </SideBarContainer>
  );
}
```

### Passo 3: Testar

```bash
npm run dev
```

**Resultado esperado:**
- Após 2 segundos, deve aparecer na sidebar:
  ```
  Logado como:
  Math Ramos (TESTE)
  test@academia.example
  ```

---

## 🎯 CENÁRIO 3: Testar ProtectedRoute (SIMULAÇÃO)

### Passo 1: Ativar Proteção Temporária

Edite `src/Components/ProtectedRoute.tsx`:

```typescript
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAuth();

  // 🧪 TESTE: Ativar proteção temporariamente
  if (!isAuthenticated) {
    console.log('🔒 Acesso negado - redirecionando para login');
    return <Navigate to="/login" replace />;
  }

  console.log('✅ Acesso permitido');
  return <>{children}</>;
};
```

### Passo 2: Proteger uma Rota

Edite `src/index.tsx`:

```typescript
import ProtectedRoute from './Components/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';

const router = createBrowserRouter([
  {
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { path: "/", element: <App /> },
      { path: "/membros", element: <Members /> },
      // ... outras rotas
    ]
  },
  { path: "/login", element: <Login /> }
]);

createRoot(document.getElementById('root') as HTMLElement).render(
  <AuthProvider>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </AuthProvider>
);
```

### Passo 3: Testar Fluxo

```bash
npm run dev
```

**Resultado esperado:**

1. **Sem mock de login:**
   - Abre a aplicação
   - Redireciona para `/login` imediatamente
   - Console: "🔒 Acesso negado - redirecionando para login"

2. **Com mock de login (Cenário 2):**
   - Abre a aplicação
   - Mostra tela de login por 2 segundos
   - Após 2 segundos, redireciona para home
   - Console: "✅ Acesso permitido"

---

## 🎯 CENÁRIO 4: Testar Interceptor Axios (SIMULAÇÃO)

### Passo 1: Ativar Interceptor

Edite `src/axios.ts`:

```typescript
import { getToken } from './utils/auth';

// 🧪 TESTE: Descomentar interceptor
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    console.log('🔑 Token atual:', token || 'Nenhum');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('✅ Token adicionado ao header');
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
```

### Passo 2: Simular Token

Edite `src/utils/auth.ts`:

```typescript
// 🧪 TESTE: Simular token
export const getToken = (): string | null => {
  // Simula token salvo
  return 'mock-jwt-token-12345';
};
```

### Passo 3: Testar Request

```bash
npm run dev
# Abra a página de Membros
# Abra o console do navegador
# Verifique as requisições
```

**Resultado esperado no console:**
```
🔑 Token atual: mock-jwt-token-12345
✅ Token adicionado ao header
```

**Verifique no Network (DevTools):**
- Abra DevTools → Network
- Filtre por XHR
- Clique em qualquer request
- Headers → Request Headers
- Deve ter: `Authorization: Bearer mock-jwt-token-12345`

---

## 🎯 CENÁRIO 5: Testar Login Completo (MOCK COMPLETO)

### Passo 1: Implementar Login Mock

Edite `src/contexts/AuthContext.tsx`:

```typescript
const login = async (email: string, password: string) => {
  console.log('🧪 Mock Login:', { email, password });
  
  // Simula delay de API
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Simula validação
  if (email === 'admin@academia.example' && password === '123456') {
    const mockUser: User = {
      id: '1',
      name: 'Admin Exemplo',
      email: 'admin@academia.example',
      role: 'admin'
    };
    
    const mockToken = 'mock-jwt-token-' + Date.now();
    localStorage.setItem('token', mockToken);
    setUser(mockUser);
    
    console.log('✅ Login bem-sucedido!');
  } else {
    console.error('❌ Credenciais inválidas');
    throw new Error('Credenciais inválidas');
  }
};

const logout = () => {
  localStorage.removeItem('token');
  setUser(null);
  console.log('👋 Logout realizado');
};
```

### Passo 2: Implementar Página de Login

Edite `src/Pages/Login/index.tsx`:

```typescript
import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await login(email, password);
      navigate('/');
    } catch (error) {
      alert('Erro ao fazer login! Use: admin@academia.example / 123456');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      background: '#1a1919'
    }}>
      <form onSubmit={handleSubmit} style={{
        background: '#2a2a2a',
        padding: '40px',
        borderRadius: '12px',
        width: '400px'
      }}>
        <h1 style={{ color: '#fff', marginBottom: '24px' }}>🏋️ Academia Exemplo</h1>
        
        <div style={{ marginBottom: '16px' }}>
          <label style={{ color: '#fff', display: 'block', marginBottom: '8px' }}>
            Email
          </label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@academia.example"
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '6px',
              border: '1px solid #444',
              background: '#1a1a1a',
              color: '#fff'
            }}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ color: '#fff', display: 'block', marginBottom: '8px' }}>
            Senha
          </label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="123456"
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '6px',
              border: '1px solid #444',
              background: '#1a1a1a',
              color: '#fff'
            }}
          />
        </div>

        <button 
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '6px',
            border: 'none',
            background: '#8B5CF6',
            color: '#fff',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1
          }}
        >
          {loading ? 'Entrando...' : 'Entrar'}
        </button>

        <p style={{ color: '#888', fontSize: '12px', marginTop: '16px', textAlign: 'center' }}>
          🧪 Teste: admin@academia.example / 123456
        </p>
      </form>
    </div>
  );
}

export default Login;
```

### Passo 3: Adicionar Botão de Logout

Edite `src/Components/Sidebar/index.tsx`:

```typescript
import { useAuth } from '../../hooks/useAuth';
import { MdLogout } from 'react-icons/md';

function Sidebar() {
  const { user, isAuthenticated, logout } = useAuth();
  
  return (
    <SideBarContainer>
      {/* ... código existente ... */}

      {/* Botão de Logout */}
      {isAuthenticated && (
        <div style={{ padding: '16px' }}>
          <StyledButton 
            variant="sidebar" 
            fullWidth 
            onClick={logout}
          >
            <span className="button-icon">
              <MdLogout size={22} />
            </span>
            <span className="button-label">Sair</span>
          </StyledButton>
        </div>
      )}
    </SideBarContainer>
  );
}
```

### Passo 4: Testar Fluxo Completo

```bash
npm run dev
```

**Fluxo de teste:**

1. ✅ Abre aplicação → Redireciona para `/login`
2. ✅ Digite: `admin@academia.example` / `123456`
3. ✅ Clique em "Entrar"
4. ✅ Aguarda 1 segundo (simulando API)
5. ✅ Redireciona para home
6. ✅ Sidebar mostra nome do usuário
7. ✅ Clique em "Sair"
8. ✅ Redireciona para `/login`

---

## ✅ CHECKLIST DE TESTES

### Estrutura
- [x] Todos os arquivos criados
- [x] Imports funcionando
- [x] Sem erros de TypeScript

### Funcionalidades Mock
- [ ] Login mock funciona
- [ ] Logout mock funciona
- [ ] ProtectedRoute redireciona
- [ ] Token adicionado nos headers
- [ ] Usuário exibido na sidebar

### Fluxo Completo
- [ ] Login → Home → Logout → Login
- [ ] Acesso negado sem login
- [ ] Acesso permitido com login

---

## 🧹 LIMPEZA APÓS TESTES

Após testar, **remova os códigos de teste**:

1. ❌ Remova mock de login do AuthContext
2. ❌ Remova exibição de usuário da Sidebar (ou mantenha)
3. ❌ Comente ProtectedRoute novamente
4. ❌ Comente interceptors do axios
5. ❌ Remova token mock do utils/auth

**Ou mantenha tudo e use como base quando implementar o backend real!**

---

## 📚 PRÓXIMOS PASSOS

Quando tiver backend real:
1. Substitua mocks por chamadas reais de API
2. Implemente validação JWT real
3. Adicione refresh token
4. Implemente recuperação de senha
5. Adicione 2FA (opcional)

---

**Última atualização:** Janeiro 2024  
**Status:** Pronto para testar
