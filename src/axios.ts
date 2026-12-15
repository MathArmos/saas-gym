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
  const response = await api.post(`/tenant/plans?tenantId=${tenantId}`, data);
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
// 👥 MEMBROS (Tenant)
// ========================================

// Interface para dados de cartão de crédito
export interface CreditCardData {
  holderName: string;
  number: string;
  expiryMonth: string;
  expiryYear: string;
  ccv: string;
}

// Interface para criar membro
export interface CreateMemberPayload {
  tenantId: string;
  name: string;
  cpf: string;
  birthDate: string;
  phone: string;
  email: string;
  planId: string;
  paymentMethod: 'PIX' | 'CREDIT_CARD' | 'BOLETO';
  serialCatraca?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  address?: string;
  addressNumber?: string;
  postalCode?: string;
  creditCard?: CreditCardData;
  remoteIp?: string;
}

// Membro bruto vindo da API
interface BackendMemberRaw {
  id: string;
  serialCatraca?: string;
  planId: string;
  name: string;
  cpf: string;
  postalCode?: string;
  address?: string;
  addressNumber?: string;
  birthDate?: string;
  gender?: string;
  phone: string;
  email: string;
  enrollmentDate?: string;
  status: string;
  paymentMethod?: string;
}

// Membro mapeado retornado por getMembros()
export interface MappedMember {
  id: string;
  idTurnstile: string;
  idPlan: string;
  name: string;
  cpf: string;
  cep: string;
  street: string;
  number: string;
  dataBirth: string;
  gender: string;
  phone: string;
  email: string;
  registrationDate: string;
  status: string;
  paymentMethod: string;
}

// Input de create (shape do formulário)
export interface MemberCreateInput {
  idTurnstile?: string;
  idPlan: string;
  name: string;
  cpf: string;
  dataBirth: string;
  phone: string;
  email: string;
  paymentMethod: string;
  gender?: string;
  cep?: string;
  street?: string;
  number?: string;
}

// Input de update
export interface MemberUpdateInput {
  name?: string;
  phone?: string;
  email?: string;
  idPlan?: string;
  idTurnstile?: string;
  gender?: string;
  street?: string;
  number?: string;
  cep?: string;
}

// Pagamento bruto vindo da API
interface BackendPaymentRaw {
  id: string;
  memberId: string;
  amountCents: number;
  dueDate: string;
  paymentDate: string;
  status: string;
}

export interface CreatePaymentInput {
  memberId: string;
  amountCents: number;
  dueDate: string;
  paymentMethod?: string;
}

export interface UpdatePaymentInput {
  status: string;
}

// Treinador (as telas usam "nome", como nos outros cadastros)
export interface Trainer {
  id?: string;
  nome: string;
  [key: string]: unknown;
}

// Mapeamento de status backend → frontend
const mapStatusToFrontend = (status: string): string => {
  const map: Record<string, string> = {
    'ACTIVE': 'ativo',
    'PENDING': 'pendente',
    'CANCELLED': 'inativo',
    'EXPIRED': 'inativo',
    'OVERDUE': 'inadimplente'
  };
  return map[status] || 'pendente';
};

// Mapeamento de método de pagamento frontend → backend
const mapPaymentMethodToBackend = (method: string): string => {
  const map: Record<string, string> = {
    'pix': 'PIX',
    'cartao': 'CREDIT_CARD',
    'credit_card': 'CREDIT_CARD',
    'boleto': 'BOLETO'
  };
  return map[method?.toLowerCase()] || 'PIX';
};

// Helper para obter IP do cliente (necessário para cartão de crédito)
const getClientIp = async (): Promise<string> => {
  try {
    const response = await fetch('https://api.ipify.org?format=json');
    const data = await response.json();
    return data.ip;
  } catch {
    return '127.0.0.1';
  }
};

export const getMembros = async (): Promise<MappedMember[]> => {
  const tenantId = getTenantId();
  if (!tenantId) return [];
  const response = await api.get(`/tenant/members?tenantId=${tenantId}`);
  return response.data.map((m: BackendMemberRaw) => ({
    id: m.id,
    idTurnstile: m.serialCatraca || '',
    idPlan: m.planId,
    name: m.name,
    cpf: m.cpf,
    cep: m.postalCode || '',
    street: m.address || '',
    number: m.addressNumber || '',
    dataBirth: m.birthDate || '',
    gender: m.gender?.toLowerCase() || '',
    phone: m.phone,
    email: m.email,
    registrationDate: m.enrollmentDate?.split('T')[0] || '',
    status: mapStatusToFrontend(m.status),
    paymentMethod: m.paymentMethod?.toLowerCase() || '',
  }));
};

export const createMembro = async (membro: MemberCreateInput, creditCard?: CreditCardData): Promise<MappedMember> => {
  const tenantId = getTenantId();
  const paymentMethod = mapPaymentMethodToBackend(membro.paymentMethod);

  // Monta o payload apenas com campos que têm valor
  const payload: CreateMemberPayload = {
    tenantId,
    name: membro.name,
    cpf: membro.cpf.replace(/\D/g, ''),
    birthDate: membro.dataBirth,
    phone: membro.phone.replace(/\D/g, ''),
    email: membro.email,
    planId: membro.idPlan,
    paymentMethod: paymentMethod as 'PIX' | 'CREDIT_CARD' | 'BOLETO',
  };

  // Adiciona campos opcionais apenas se tiverem valor válido
  if (membro.idTurnstile && membro.idTurnstile.trim()) {
    payload.serialCatraca = membro.idTurnstile.trim();
  }
  if (membro.gender && membro.gender.trim()) {
    // Mapeia o gender para o formato esperado pelo backend
    const genderMap: Record<string, string> = {
      'masculino': 'MALE',
      'feminino': 'FEMALE',
      'outro': 'OTHER',
      'male': 'MALE',
      'female': 'FEMALE',
      'other': 'OTHER'
    };
    const mappedGender = genderMap[membro.gender.toLowerCase()] || membro.gender.toUpperCase();
    if (['MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY'].includes(mappedGender)) {
      payload.gender = mappedGender as 'MALE' | 'FEMALE' | 'OTHER';
    }
  }
  if (membro.street && membro.street.trim()) {
    payload.address = membro.street.trim();
  }
  if (membro.number && membro.number.trim()) {
    payload.addressNumber = membro.number.trim();
  }
  if (membro.cep && membro.cep.trim()) {
    const cepLimpo = membro.cep.replace(/\D/g, '');
    if (cepLimpo.length === 8) {
      payload.postalCode = cepLimpo;
    }
  }

  // Se for cartão de crédito, adiciona dados do cartão
  if (paymentMethod === 'CREDIT_CARD' && creditCard) {
    payload.creditCard = creditCard;
    payload.remoteIp = await getClientIp();
  }

  // Debug: Log do payload enviado
  console.log('📤 Payload enviado para criar membro:', JSON.stringify(payload, null, 2));

  const response = await api.post(`/tenant/members?tenantId=${tenantId}`, payload);
  return response.data;
};

export const updateMembro = async (id: string, membro: MemberUpdateInput): Promise<MappedMember> => {
  const tenantId = getTenantId();

  // Monta payload apenas com campos permitidos pelo UpdateMemberSchema
  const payload: Partial<CreateMemberPayload> = {};

  if (membro.name) payload.name = membro.name;
  if (membro.phone) payload.phone = membro.phone.replace(/\D/g, '');
  if (membro.email) payload.email = membro.email;
  if (membro.idPlan) payload.planId = membro.idPlan;
  if (membro.idTurnstile) payload.serialCatraca = membro.idTurnstile;
  if (membro.gender) payload.gender = membro.gender.toUpperCase() as 'MALE' | 'FEMALE' | 'OTHER';
  if (membro.street) payload.address = membro.street;
  if (membro.number) payload.addressNumber = membro.number;
  if (membro.cep) payload.postalCode = membro.cep.replace(/\D/g, '');

  const response = await api.put(`/tenant/members/${id}?tenantId=${tenantId}`, payload);
  return response.data;
};

export const deleteMembro = async (id: string): Promise<void> => {
  const tenantId = getTenantId();
  await api.delete(`/tenant/members/${id}/cancel?tenantId=${tenantId}`);
};

// ========================================
// 📊 DASHBOARD
// ========================================

export interface DashboardSummary {
  totalRevenueCents: number;
  expectedRevenueCents: number;
  activeSubscriptions: number;
  delinquencyRate: number;
  period: {
    month: number;
    year: number;
  };
}

export interface RevenueMonthlyData {
  period: string;
  revenueCents: number;
}

export interface PaymentStatusData {
  status: string;
  count: number;
  percentage: number;
  amountCents: number;
}

export interface RevenueVsGoalData {
  period: string;
  revenueCents: number;
  goalCents: number;
  achievedPercentage: number;
}

export interface DelinquencyRateData {
  period: string;
  rate: number;
  overdueCount: number;
  totalCount: number;
}

export interface MembersByPlanData {
  planId: string;
  planName: string;
  count: number;
  percentage: number;
}

export interface GrowthData {
  period: string;
  newMembers: number;
  totalActive: number;
  churnedMembers: number;
}

export interface PaymentMethodData {
  method: string;
  count: number;
  percentage: number;
  revenueCents: number;
}

export interface DashboardCharts {
  period: {
    start: string;
    end: string;
  };
  revenueMonthly: RevenueMonthlyData[];
  paymentStatus: PaymentStatusData[];
  revenueVsGoal: RevenueVsGoalData[];
  delinquencyRate: DelinquencyRateData[];
  membersByPlan: MembersByPlanData[];
  growth: GrowthData[];
  paymentMethods: PaymentMethodData[];
}

export interface TenantGoal {
  id: string;
  tenantId: string;
  year: number;
  month: number;
  revenueCents: number;
  membersCount: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateGoalData {
  year: number;
  month: number;
  revenueCents: number;
  membersCount?: number;
}

export interface UpdateGoalData {
  revenueCents?: number;
  membersCount?: number | null;
}

// Dashboard Summary
export const getDashboardSummary = async (year?: number, month?: number): Promise<DashboardSummary> => {
  const tenantId = getTenantId();
  if (!tenantId) throw new Error('Tenant não selecionado');

  let url = `/tenant/dashboard/summary?tenantId=${tenantId}`;
  if (year) url += `&year=${year}`;
  if (month) url += `&month=${month}`;

  const response = await api.get(url);
  return response.data;
};

// Dashboard Charts
export const getDashboardCharts = async (startDate?: string, endDate?: string): Promise<DashboardCharts> => {
  const tenantId = getTenantId();
  if (!tenantId) throw new Error('Tenant não selecionado');

  let url = `/tenant/dashboard/charts?tenantId=${tenantId}`;
  if (startDate) url += `&startDate=${startDate}`;
  if (endDate) url += `&endDate=${endDate}`;

  const response = await api.get(url);
  return response.data;
};

// Goals CRUD
export const getGoals = async (): Promise<TenantGoal[]> => {
  const tenantId = getTenantId();
  if (!tenantId) return [];

  const response = await api.get(`/tenant/dashboard/goals?tenantId=${tenantId}`);
  return response.data;
};

export const getGoalById = async (id: string): Promise<TenantGoal> => {
  const tenantId = getTenantId();
  if (!tenantId) throw new Error('Tenant não selecionado');

  const response = await api.get(`/tenant/dashboard/goals/${id}?tenantId=${tenantId}`);
  return response.data;
};

export const createGoal = async (data: CreateGoalData): Promise<TenantGoal> => {
  const tenantId = getTenantId();
  if (!tenantId) throw new Error('Tenant não selecionado');

  const response = await api.post('/tenant/dashboard/goals', { ...data, tenantId });
  return response.data;
};

export const updateGoal = async (id: string, data: UpdateGoalData): Promise<TenantGoal> => {
  const tenantId = getTenantId();
  if (!tenantId) throw new Error('Tenant não selecionado');

  const response = await api.put(`/tenant/dashboard/goals/${id}?tenantId=${tenantId}`, data);
  return response.data;
};

export const deleteGoal = async (id: string): Promise<void> => {
  const tenantId = getTenantId();
  if (!tenantId) throw new Error('Tenant não selecionado');

  await api.delete(`/tenant/dashboard/goals/${id}?tenantId=${tenantId}`);
};

// ========================================
// 💳 PAGAMENTOS
// ========================================

// Converte status do backend para o padrão do front-end
const mapPaymentStatus = (backendStatus: string): string => {
  switch (backendStatus) {
    case 'CONFIRMED':
    case 'MANUAL':
      return 'pago';
    case 'PENDING':
    case 'GATEWAY_PENDING':
      return 'pendente';
    case 'OVERDUE':
    case 'GATEWAY_FAILED':
      return 'atrasado';
    case 'CANCELLED':
    case 'REFUNDED':
      return 'cancelado';
    default:
      return backendStatus.toLowerCase();
  }
};

export const getPagamentos = async () => {
  const tenantId = getTenantId();
  if (!tenantId) throw new Error('Tenant não selecionado');

  // Busca pagamentos e membros em paralelo para enriquecer o planId
  const [paymentsRes, membersRes] = await Promise.all([
    api.get(`/tenant/payments?tenantId=${tenantId}`),
    api.get(`/tenant/members?tenantId=${tenantId}`),
  ]);

  const memberMap = new Map<string, BackendMemberRaw>(
    membersRes.data.map((m: BackendMemberRaw): [string, BackendMemberRaw] => [m.id, m])
  );

  return paymentsRes.data.map((p: BackendPaymentRaw) => {
    const member = memberMap.get(p.memberId);
    return {
      id: p.id,
      idMembro: p.memberId,
      idPlano: member?.planId ?? '',
      valor: String(p.amountCents),
      dataVencimento: p.dueDate,
      dataPagamento: p.paymentDate ?? null,
      status: mapPaymentStatus(p.status),
      metodoPagamento: member?.paymentMethod ?? '',
      historico: [],
    };
  });
};

export const createPagamento = async (pagamento: CreatePaymentInput) => {
  const tenantId = getTenantId();
  if (!tenantId) throw new Error('Tenant não selecionado');

  const idempotencyKey = `frontend-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const response = await api.post(`/tenant/payments?tenantId=${tenantId}`, pagamento, {
    headers: { 'x-idempotency-key': idempotencyKey },
  });
  return response.data;
};

export const updatePagamento = async (id: string, pagamento: UpdatePaymentInput) => {
  const tenantId = getTenantId();
  if (!tenantId) throw new Error('Tenant não selecionado');

  if (pagamento.status === 'pago') {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    await api.patch(`/tenant/payments/${id}/mark-paid?tenantId=${tenantId}`, {
      markedAsPaidBy: user.id,
    });
  } else if (pagamento.status === 'cancelado') {
    await api.patch(`/tenant/payments/${id}/cancel?tenantId=${tenantId}`);
  } else {
    // Reenviar notificação — status não muda
    await api.post(`/tenant/payments/${id}/resend-notification?tenantId=${tenantId}`);
  }
};

export const deletePagamento = async (id: string) => {
  const tenantId = getTenantId();
  if (!tenantId) throw new Error('Tenant não selecionado');

  await api.patch(`/tenant/payments/${id}/cancel?tenantId=${tenantId}`);
};

// ========================================
// 👨‍🏫 TREINADORES (TODO: Implementar no backend)
// ========================================

export const getTreinadores = async () => {
  // TODO: Implementar quando backend estiver pronto
  return [];
};

export const createTreinador = async (treinador: Trainer) => {
  // TODO: Implementar quando backend estiver pronto
  console.warn('createTreinador: Backend não implementado ainda');
  return treinador;
};

export const updateTreinador = async (id: string, treinador: Trainer) => {
  // TODO: Implementar quando backend estiver pronto
  console.warn('updateTreinador: Backend não implementado ainda');
  return treinador;
};

export const deleteTreinador = async (id: string) => {
  // TODO: Implementar quando backend estiver pronto
  console.warn('deleteTreinador: Backend não implementado ainda');
};

export default api;