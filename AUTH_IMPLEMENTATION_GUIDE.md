# 🔐 GUIA DE IMPLEMENTAÇÃO DE AUTENTICAÇÃO

## 📋 STATUS ATUAL

✅ **Estrutura preparada** - Todos os arquivos e stubs criados  
⏳ **Aguardando backend** - Implementação real quando tiver API

---

## 📁 ARQUIVOS CRIADOS

### 1. Context e Hooks
```
src/
├── contexts/
│   └── AuthContext.tsx       ✅ Context com interface User e métodos
├── hooks/
│   └── useAuth.ts            ✅ Re-export do hook
└── utils/
    └── auth.ts               ✅ Funções de token (stubs)
```

### 2. Componentes
```
src/
└── Components/
    └── ProtectedRoute.tsx    ✅ Componente de proteção (stub)
```

### 3. Configuração
```
src/
└── axios.ts                  ✅ Interceptors preparados (comentados)
```

---

## 🚀 QUANDO IMPLEMENTAR AUTH (COM BACKEND REAL)

### PASSO 1: Backend - Criar Endpoints

```typescript
// Endpoints necessários no backend
POST /auth/login
  Body: { email, password }
  Response: { token, refreshToken, user }

POST /auth/refresh
  Body: { refreshToken }
  Response: { token }

POST /auth/logout
  Body: { refreshToken }
  Response: { success }

GET /auth/me
  Headers: { Authorization: Bearer <token> }
  Response: { user }
```

### PASSO 2: Frontend - Implementar AuthContext

```typescript
// src/contexts/AuthContext.tsx

// 1. Descomentar imports
import api from '../axios';
import { setToken, removeToken } from '../utils/auth';

// 2. Implementar login
const login = async (email: string, password: string) => {
  const response = await api.post('/auth/login', { email, password });
  const { token, user } = response.data;
  setToken(token);
  setUser(user);
};

// 3. Implementar logout
const logout = () => {
  removeToken();
  setUser(null);
};

// 4. Adicionar useEffect para verificar token ao carregar
useEffect(() => {
  const token = getToken();
  if (token && isTokenValid(token)) {
    // Buscar dados do usuário
    api.get('/auth/me').then(res => setUser(res.data));
  }
}, []);
```

### PASSO 3: Frontend - Implementar utils/auth.ts

```typescript
// src/utils/auth.ts

export const getToken = (): string | null => {
  return localStorage.getItem('token');
};

export const setToken = (token: string): void => {
  localStorage.setItem('token', token);
};

export const removeToken = (): void => {
  localStorage.removeItem('token');
};

export const isTokenValid = (token: string): boolean => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

export const decodeToken = (token: string): any => {
  const payload = JSON.parse(atob(token.split('.')[1]));
  return payload;
};
```

### PASSO 4: Frontend - Ativar Interceptors

```typescript
// src/axios.ts

// Descomentar os interceptors
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeToken();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

### PASSO 5: Frontend - Ativar ProtectedRoute

```typescript
// src/Components/ProtectedRoute.tsx

import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  requiredRole 
}) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
```

### PASSO 6: Frontend - Proteger Rotas

```typescript
// src/index.tsx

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
      // ... outras rotas protegidas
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

### PASSO 7: Frontend - Implementar Página de Login

```typescript
// src/Pages/Login/index.tsx

import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (error) {
      alert('Erro ao fazer login!');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
      />
      <input 
        type="password" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
      />
      <button type="submit">Entrar</button>
    </form>
  );
}
```

---

## 🎯 CHECKLIST DE IMPLEMENTAÇÃO

### Backend
- [ ] Criar endpoint POST /auth/login
- [ ] Criar endpoint POST /auth/refresh
- [ ] Criar endpoint POST /auth/logout
- [ ] Criar endpoint GET /auth/me
- [ ] Implementar geração de JWT
- [ ] Implementar validação de JWT
- [ ] Implementar refresh token
- [ ] Hash de senhas (bcrypt)

### Frontend
- [ ] Implementar login real no AuthContext
- [ ] Implementar logout real no AuthContext
- [ ] Implementar funções de token em utils/auth.ts
- [ ] Descomentar interceptors no axios.ts
- [ ] Ativar ProtectedRoute
- [ ] Proteger rotas no index.tsx
- [ ] Implementar página de Login funcional
- [ ] Adicionar botão de Logout na Sidebar
- [ ] Testar fluxo completo

---

## 🔒 SEGURANÇA - BOAS PRÁTICAS

### 1. Tokens
- ✅ JWT com expiração curta (15min)
- ✅ Refresh token com expiração longa (7 dias)
- ✅ Armazenar tokens em localStorage (ou httpOnly cookies)
- ✅ Validar assinatura do JWT no backend

### 2. Senhas
- ✅ Hash com bcrypt (salt rounds >= 10)
- ✅ Nunca retornar senha na API
- ✅ Validar força da senha no frontend

### 3. Rotas
- ✅ Proteger todas as rotas sensíveis
- ✅ Validar permissões no backend (não confiar no frontend)
- ✅ Implementar RBAC (Role-Based Access Control)

### 4. Requests
- ✅ HTTPS em produção
- ✅ CORS configurado corretamente
- ✅ Rate limiting no backend
- ✅ Sanitizar inputs

---

## 📚 BIBLIOTECAS RECOMENDADAS

### Backend (Node.js)
```bash
npm install jsonwebtoken bcrypt
npm install @types/jsonwebtoken @types/bcrypt --save-dev
```

### Frontend (Opcional)
```bash
npm install jwt-decode  # Para decodificar JWT no frontend
```

---

## 🎓 RECURSOS

- [JWT.io](https://jwt.io/) - Debugger de JWT
- [OWASP Auth Cheatsheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [React Router Auth Tutorial](https://reactrouter.com/en/main/start/tutorial#authentication)

---

**Última atualização:** Janeiro 2024  
**Status:** Estrutura preparada, aguardando backend
