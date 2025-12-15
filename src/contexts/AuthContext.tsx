import React, { createContext, useState, useContext, useEffect } from 'react';
import type { ReactNode } from 'react';
// TODO: Implementar quando tiver backend real
// Interface do usuário autenticado
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  // TODO: Adicionar refresh token, updateUser, etc
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Verificar se já tem usuário logado ao carregar
  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
      console.log('✅ Usuário restaurado do localStorage');
    }
  }, []);

  // 🧪 MOCK: Login simulado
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
      localStorage.setItem('user', JSON.stringify(mockUser));
      setUser(mockUser);
      
      console.log('✅ Login bem-sucedido!');
    } else {
      console.error('❌ Credenciais inválidas');
      throw new Error('Credenciais inválidas');
    }
  };

  // 🧪 MOCK: Logout
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    console.log('👋 Logout realizado');
  };

  
  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        isAuthenticated: !!user, 
        login, 
        logout 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
};
