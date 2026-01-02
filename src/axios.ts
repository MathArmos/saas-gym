import axios from 'axios';
// import { getToken } from './utils/auth';

const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
});

// TODO: Descomentar quando implementar auth
// Interceptor para adicionar token em todas as requests
// api.interceptors.request.use(
//   (config) => {
//     const token = getToken();
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// TODO: Interceptor para tratar erros 401 (não autenticado)
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       // Redirecionar para login ou refresh token
//       // window.location.href = '/login';
//     }
//     return Promise.reject(error);
//   }
// );

// ========================================
// 📋 PLANOS
// ========================================

export const getPlanos = async () => {
  const response = await api.get('/planos');
  return response.data;
};

export const createPlano = async (plano: any) => {
  const response = await api.post('/planos', plano);
  return response.data;
};

export const updatePlano = async (id: string, plano: any) => {
  const response = await api.put(`/planos/${id}`, plano);
  return response.data;
};

export const deletePlano = async (id: string) => {
  const response = await api.delete(`/planos/${id}`);
  return response.data;
};


export const getMembros = async () => {
  const response = await api.get('/membros');
  return response.data;
};

export const createMembro = async (membro: any) => {
  const response = await api.post('/membros', membro);
  return response.data;
};

export const updateMembro = async (id: string, membro: any) => {
  const response = await api.put(`/membros/${id}`, membro);
  return response.data;
};

export const deleteMembro = async (id: string) => {
  const response = await api.delete(`/membros/${id}`);
  return response.data;
};

// ========================================
// 💳 PAGAMENTOS
// ========================================

export const getPagamentos = async () => {
  const response = await api.get('/pagamentos');
  return response.data;
};

export const createPagamento = async (pagamento: any) => {
  const response = await api.post('/pagamentos', pagamento);
  return response.data;
};

export const updatePagamento = async (id: string, pagamento: any) => {
  const response = await api.put(`/pagamentos/${id}`, pagamento);
  return response.data;
};

export const deletePagamento = async (id: string) => {
  const response = await api.delete(`/pagamentos/${id}`);
  return response.data;
};

// ========================================
// 👨‍🏫 TREINADORES
// ========================================

export const getTreinadores = async () => {
  const response = await api.get('/treinadores');
  return response.data;
};

export const createTreinador = async (treinador: any) => {
  const response = await api.post('/treinadores', treinador);
  return response.data;
};

export const updateTreinador = async (id: string, treinador: any) => {
  const response = await api.put(`/treinadores/${id}`, treinador);
  return response.data;
};

export const deleteTreinador = async (id: string) => {
  const response = await api.delete(`/treinadores/${id}`);
  return response.data;
};

export default api;