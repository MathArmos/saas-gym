import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { Tenant } from '../axios';
import { getTenants, setTenantId as setTenantIdStorage, clearTenantId } from '../axios';
import { useAuth } from '../hooks/useAuth';

interface TenantContextType {
  // Estado
  tenants: Tenant[];
  currentTenant: Tenant | null;
  isLoading: boolean;
  hasTenantSelected: boolean;

  // Ações
  selectTenant: (tenant: Tenant) => void;
  clearTenant: () => void;
  refreshTenants: () => Promise<void>;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export const TenantProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [currentTenant, setCurrentTenant] = useState<Tenant | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { user, isAuthenticated } = useAuth();

  // Verifica se é SaasAdmin (pode selecionar qualquer tenant)
  const isSaasAdmin = user?.userType === 'saas_admin';

  // Carrega tenants ao autenticar (apenas SaasAdmin)
  useEffect(() => {
    if (isAuthenticated && isSaasAdmin) {
      loadTenants();
    } else if (isAuthenticated && !isSaasAdmin) {
      // Admin/User do Tenant: tenantId vem do token (implementar quando tiver no JWT)
      // Por enquanto, tenta recuperar do localStorage
      const savedTenantId = localStorage.getItem('tenantId');
      if (savedTenantId) {
        // Busca o tenant pelo ID salvo
        loadTenantFromStorage(savedTenantId);
      } else {
        setIsLoading(false);
      }
    } else {
      setIsLoading(false);
    }
  }, [isAuthenticated, isSaasAdmin]);

  // Recupera tenant selecionado do localStorage ao carregar
  useEffect(() => {
    if (tenants.length > 0) {
      const savedTenantId = localStorage.getItem('tenantId');
      if (savedTenantId) {
        const savedTenant = tenants.find(t => t.id === savedTenantId);
        if (savedTenant) {
          setCurrentTenant(savedTenant);
        }
      }
    }
  }, [tenants]);

  const loadTenants = async () => {
    try {
      setIsLoading(true);
      const data = await getTenants();
      setTenants(data);
    } catch (error) {
      console.error('Erro ao carregar tenants:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadTenantFromStorage = async (tenantId: string) => {
    try {
      setIsLoading(true);
      // Para não-SaasAdmin, podemos criar um objeto tenant mínimo
      // ou buscar do backend se necessário
      setCurrentTenant({
        id: tenantId,
        name: 'Tenant',
        slug: '',
        isActive: true,
        createdAt: '',
        updatedAt: ''
      });
    } finally {
      setIsLoading(false);
    }
  };

  const selectTenant = useCallback((tenant: Tenant) => {
    setCurrentTenant(tenant);
    setTenantIdStorage(tenant.id);
    console.log(`✅ Tenant selecionado: ${tenant.name}`);
  }, []);

  const clearTenant = useCallback(() => {
    setCurrentTenant(null);
    clearTenantId();
    console.log('🔄 Tenant desmarcado');
  }, []);

  const refreshTenants = useCallback(async () => {
    if (isSaasAdmin) {
      await loadTenants();
    }
  }, [isSaasAdmin]);

  return (
    <TenantContext.Provider
      value={{
        tenants,
        currentTenant,
        isLoading,
        hasTenantSelected: !!currentTenant,
        selectTenant,
        clearTenant,
        refreshTenants
      }}
    >
      {children}
    </TenantContext.Provider>
  );
};

export const useTenant = () => {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error('useTenant deve ser usado dentro de TenantProvider');
  }
  return context;
};
