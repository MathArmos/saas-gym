import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
});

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

export default api;