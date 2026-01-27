import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token em todas as requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratar erros 401 (não autenticado)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ========================================
// 🔐 AUTENTICAÇÃO
// ========================================

export interface LoginRequest {
  email: string;
  password: string;
  userType: 'saas_admin' | 'admin' | 'user';
  tenantSlug?: string;
}

export interface LoginResponse {
  accessToken: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
    userType: string;
  };
}

export const loginApi = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await api.post('/auth/login', data);
  return response.data;
};

export const getMeApi = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

// ========================================
// 🏢 TENANT MANAGEMENT (SAAS Context)
// ========================================

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Busca todos os tenants (apenas SaasAdmin)
export const getTenants = async (): Promise<Tenant[]> => {
  const response = await api.get('/saas/tenants');
  return response.data;
};

// Busca tenant por ID
export const getTenantById = async (id: string): Promise<Tenant> => {
  const response = await api.get(`/saas/tenants/${id}`);
  return response.data;
};

// Busca tenant por slug
export const getTenantBySlug = async (slug: string): Promise<Tenant> => {
  const response = await api.get(`/saas/tenants/slug/${slug}`);
  return response.data;
};

// ========================================
// 🏢 TENANT ID (Context Helper)
// ========================================

// Obtém tenantId do localStorage (gerenciado pelo TenantContext)
export const getTenantId = (): string => {
  const tenantId = localStorage.getItem('tenantId');
  if (!tenantId) {
    console.warn('TenantId não encontrado. Selecione um tenant.');
    return '';
  }
  return tenantId;
};

export const setTenantId = (tenantId: string) => {
  localStorage.setItem('tenantId', tenantId);
};

export const clearTenantId = () => {
  localStorage.removeItem('tenantId');
};

// ========================================
// 🏋️ MODALIDADES (Tenant)
// ========================================

export interface Modality {
  id: string;
  tenantId: string;
  name: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const getModalities = async (): Promise<Modality[]> => {
  const tenantId = getTenantId();
  if (!tenantId) return []; // Retorna vazio se não há tenant configurado
  const response = await api.get(`/tenant/modalities?tenantId=${tenantId}`);
  return response.data;
};

export const createModality = async (data: { name: string }): Promise<Modality> => {
  const tenantId = getTenantId();
  const response = await api.post('/tenant/modalities', { ...data, tenantId });
  return response.data;
};

export const updateModality = async (id: string, data: { name?: string }): Promise<Modality> => {
  const tenantId = getTenantId();
  const response = await api.put(`/tenant/modalities/${id}?tenantId=${tenantId}`, data);
  return response.data;
};

export const archiveModality = async (id: string): Promise<Modality> => {
  const tenantId = getTenantId();
  const response = await api.patch(`/tenant/modalities/${id}/archive?tenantId=${tenantId}`);
  return response.data;
};

// ========================================
// 📋 PLANOS (Tenant)
// ========================================

export interface Plan {
  id: string;
  tenantId: string;
  name: string;
  description: string | null;
  priceCents: number;
  interval: 'MONTHLY' | 'QUARTERLY' | 'SEMIANNUALLY' | 'YEARLY';
  trialDays: number;
  isActive: boolean;
  modalityId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePlanData {
  name: string;
  description?: string;
  priceCents: number;
  interval: 'MONTHLY' | 'QUARTERLY' | 'SEMIANNUALLY' | 'YEARLY';
  trialDays?: number;
  modalityId: string;
}

export const getPlanos = async (): Promise<Plan[]> => {
  const tenantId = getTenantId();
  if (!tenantId) return []; // Retorna vazio se não há tenant configurado
  const response = await api.get(`/tenant/plans?tenantId=${tenantId}`);
  return response.data;
};

export const createPlano = async (data: CreatePlanData): Promise<Plan> => {
  const tenantId = getTenantId();
  const response = await api.post('/tenant/plans', { ...data, tenantId });
  return response.data;
};

export const updatePlano = async (id: string, data: Partial<CreatePlanData>): Promise<Plan> => {
  const tenantId = getTenantId();
  const response = await api.put(`/tenant/plans/${id}?tenantId=${tenantId}`, data);
  return response.data;
};

export const archivePlano = async (id: string): Promise<Plan> => {
  const tenantId = getTenantId();
  const response = await api.patch(`/tenant/plans/${id}/archive?tenantId=${tenantId}`);
  return response.data;
};

// Alias para manter compatibilidade
export const deletePlano = archivePlano;

// ========================================
// 👥 MEMBROS (TODO: Implementar no backend)
// ========================================

export const getMembros = async () => {
  // TODO: Implementar quando backend estiver pronto
  return [];
};

export const createMembro = async (membro: any) => {
  // TODO: Implementar quando backend estiver pronto
  console.warn('createMembro: Backend não implementado ainda');
  return membro;
};

export const updateMembro = async (id: string, membro: any) => {
  // TODO: Implementar quando backend estiver pronto
  console.warn('updateMembro: Backend não implementado ainda');
  return membro;
};

export const deleteMembro = async (id: string) => {
  // TODO: Implementar quando backend estiver pronto
  console.warn('deleteMembro: Backend não implementado ainda');
};

// ========================================
// 💳 PAGAMENTOS (TODO: Implementar no backend)
// ========================================

export const getPagamentos = async () => {
  // TODO: Implementar quando backend estiver pronto
  return [];
};

export const createPagamento = async (pagamento: any) => {
  // TODO: Implementar quando backend estiver pronto
  console.warn('createPagamento: Backend não implementado ainda');
  return pagamento;
};

export const updatePagamento = async (id: string, pagamento: any) => {
  // TODO: Implementar quando backend estiver pronto
  console.warn('updatePagamento: Backend não implementado ainda');
  return pagamento;
};

export const deletePagamento = async (id: string) => {
  // TODO: Implementar quando backend estiver pronto
  console.warn('deletePagamento: Backend não implementado ainda');
};

// ========================================
// 👨‍🏫 TREINADORES (TODO: Implementar no backend)
// ========================================

export const getTreinadores = async () => {
  // TODO: Implementar quando backend estiver pronto
  return [];
};

export const createTreinador = async (treinador: any) => {
  // TODO: Implementar quando backend estiver pronto
  console.warn('createTreinador: Backend não implementado ainda');
  return treinador;
};

export const updateTreinador = async (id: string, treinador: any) => {
  // TODO: Implementar quando backend estiver pronto
  console.warn('updateTreinador: Backend não implementado ainda');
  return treinador;
};

export const deleteTreinador = async (id: string) => {
  // TODO: Implementar quando backend estiver pronto
  console.warn('deleteTreinador: Backend não implementado ainda');
};

export default api;