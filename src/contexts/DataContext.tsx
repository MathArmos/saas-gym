import React, { createContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { Plan as BackendPlan, CreatePlanData, Modality } from '../axios';
import {
  getPlanos as apiGetPlanos,
  createPlano as apiCreatePlano,
  updatePlano as apiUpdatePlano,
  archivePlano as apiArchivePlano,
  getModalities,
  getMembros,
  getPagamentos,
  getTreinadores
} from '../axios';
import { useAuth } from '../hooks/useAuth';
import { useTenant } from '../hooks/useTenant';

// Interface do frontend (mantém compatibilidade com componentes existentes)
interface Plano {
  id: string;
  nome: string;
  descricao: string;
  valorCentavos: string;
  intervalo: string;
  diasTeste: string;
  ativo: string;
  categoria: string; // Será mapeado para modalityId
  modalityId?: string; // ID real da modalidade no backend
}

// Plano ainda não salvo: o id e o status vêm do backend
type NovoPlano = Omit<Plano, 'id' | 'ativo'> & Partial<Pick<Plano, 'id' | 'ativo'>>;

// Mapeamento de intervalo frontend -> backend
const intervalMapToBackend: Record<string, 'MONTHLY' | 'QUARTERLY' | 'SEMIANNUALLY' | 'YEARLY'> = {
  'Mensal': 'MONTHLY',
  'Trimestral': 'QUARTERLY',
  'Semestral': 'SEMIANNUALLY',
  'Anual': 'YEARLY',
  'MONTHLY': 'MONTHLY',
  'QUARTERLY': 'QUARTERLY',
  'SEMIANNUALLY': 'SEMIANNUALLY',
  'YEARLY': 'YEARLY'
};

// Mapeamento de intervalo backend -> frontend
const intervalMapToFrontend: Record<string, string> = {
  'MONTHLY': 'Mensal',
  'QUARTERLY': 'Trimestral',
  'SEMIANNUALLY': 'Semestral',
  'YEARLY': 'Anual'
};

interface Membro {
  id: string;
  idTurnstile: string;
  idPlan: string;
  name: string;
  cpf: string;
  cep?: string;
  neighborhood?: string;
  street?: string;
  number?: string;
  dataBirth: string;
  gender: string;
  phone: string;
  email: string;
  registrationDate: string;
  status: string;
  paymentMethod: string;
}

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

interface Treinador {
  id: string;
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  especialidade: string;
  cref: string;
  dataContratacao: string;
  status: 'ativo' | 'inativo' | 'arquivado';
}

interface DataContextType {
  planos: Plano[];
  membros: Membro[];
  pagamentos: Pagamento[];
  treinadores: Treinador[];
  modalities: Modality[];
  loading: boolean;
  refreshPlanos: () => Promise<void>;
  refreshMembros: () => Promise<void>;
  refreshPagamentos: () => Promise<void>;
  refreshTreinadores: () => Promise<void>;
  refreshModalities: () => Promise<void>;
  addPlano: (plano: NovoPlano) => Promise<void>;
  updatePlano: (id: string, plano: Plano) => Promise<void>;
  deletePlano: (id: string) => Promise<void>;
}

export const DataContext = createContext<DataContextType | undefined>(undefined);

// Função para mapear plano do backend para frontend
const mapBackendToFrontend = (backendPlan: BackendPlan, modalities: Modality[]): Plano => {
  const modality = modalities.find(m => m.id === backendPlan.modalityId);
  return {
    id: backendPlan.id,
    nome: backendPlan.name,
    descricao: backendPlan.description || '',
    valorCentavos: String(backendPlan.priceCents),
    intervalo: intervalMapToFrontend[backendPlan.interval] || backendPlan.interval,
    diasTeste: String(backendPlan.trialDays),
    ativo: String(backendPlan.isActive),
    categoria: modality?.name || '',
    modalityId: backendPlan.modalityId
  };
};

// Função para mapear plano do frontend para backend
const mapFrontendToBackend = (frontendPlan: NovoPlano, modalities: Modality[]): CreatePlanData => {
  // Busca modalityId pelo nome da categoria ou usa o modalityId direto
  let modalityId = frontendPlan.modalityId;
  if (!modalityId) {
    const modality = modalities.find(m => m.name.toLowerCase() === frontendPlan.categoria.toLowerCase());
    modalityId = modality?.id || '';
  }

  return {
    name: frontendPlan.nome,
    description: frontendPlan.descricao || undefined,
    priceCents: parseInt(frontendPlan.valorCentavos) || 0,
    interval: intervalMapToBackend[frontendPlan.intervalo] || 'MONTHLY',
    trialDays: parseInt(frontendPlan.diasTeste) || 0,
    modalityId
  };
};

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [planos, setPlanos] = useState<Plano[]>([]);
  const [membros, setMembros] = useState<Membro[]>([]);
  const [pagamentos, setPagamentos] = useState<Pagamento[]>([]);
  const [treinadores, setTreinadores] = useState<Treinador[]>([]);
  const [modalities, setModalities] = useState<Modality[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();
  const { currentTenant, hasTenantSelected } = useTenant();

  // Limpa dados quando não há tenant selecionado
  const clearData = useCallback(() => {
    setPlanos([]);
    setMembros([]);
    setPagamentos([]);
    setTreinadores([]);
    setModalities([]);
  }, []);

  // Carrega dados apenas se autenticado E tenant selecionado
  useEffect(() => {
    if (isAuthenticated && hasTenantSelected) {
      loadInitialData();
    } else if (isAuthenticated && !hasTenantSelected) {
      // Autenticado mas sem tenant: limpa dados e para loading
      clearData();
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, hasTenantSelected, currentTenant?.id, clearData]);

  const loadInitialData = async () => {
    try {
      setLoading(true);

      // Carrega modalidades primeiro (necessário para mapear planos)
      let modalitiesData: Modality[] = [];
      try {
        modalitiesData = await getModalities();
        setModalities(modalitiesData);
      } catch (err) {
        console.warn('⚠️ Erro ao carregar modalidades:', err);
      }

      // Carrega planos
      let planosData: BackendPlan[] = [];
      try {
        planosData = await apiGetPlanos();
        const mappedPlanos = planosData.map(p => mapBackendToFrontend(p, modalitiesData));
        setPlanos(mappedPlanos);
      } catch (err) {
        console.warn('⚠️ Erro ao carregar planos:', err);
      }

      // Carrega outros dados em paralelo (estes são placeholders por enquanto)
      const [membrosData, pagamentosData, treinadoresData] = await Promise.all([
        getMembros(),
        getPagamentos(),
        getTreinadores()
      ]);

      setMembros(membrosData);
      setPagamentos(pagamentosData);
      setTreinadores(treinadoresData);
      console.log('✅ Dados carregados no cache global');
    } catch (error) {
      console.error('❌ Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  // Recarrega planos do servidor
  const refreshPlanos = async () => {
    try {
      const [planosData, modalitiesData] = await Promise.all([
        apiGetPlanos(),
        getModalities()
      ]);
      setModalities(modalitiesData);
      const mappedPlanos = planosData.map(p => mapBackendToFrontend(p, modalitiesData));
      setPlanos(mappedPlanos);
      console.log('🔄 Planos atualizados');
    } catch (error) {
      console.error('❌ Erro ao atualizar planos:', error);
      throw error;
    }
  };

  // Recarrega modalidades do servidor
  const refreshModalities = async () => {
    try {
      const data = await getModalities();
      setModalities(data);
      console.log('🔄 Modalidades atualizadas');
    } catch (error) {
      console.error('❌ Erro ao atualizar modalidades:', error);
      throw error;
    }
  };

  // Recarrega membros do servidor
  const refreshMembros = async () => {
    try {
      const data = await getMembros();
      setMembros(data);
      console.log('🔄 Membros atualizados');
    } catch (error) {
      console.error('❌ Erro ao atualizar membros:', error);
      throw error;
    }
  };

  // Recarrega pagamentos do servidor
  const refreshPagamentos = async () => {
    try {
      const data = await getPagamentos();
      setPagamentos(data);
      console.log('🔄 Pagamentos atualizados');
    } catch (error) {
      console.error('❌ Erro ao atualizar pagamentos:', error);
      throw error;
    }
  };

  // Recarrega treinadores do servidor
  const refreshTreinadores = async () => {
    try {
      const data = await getTreinadores();
      setTreinadores(data);
      console.log('🔄 Treinadores atualizados');
    } catch (error) {
      console.error('❌ Erro ao atualizar treinadores:', error);
      throw error;
    }
  };

  // Adiciona plano (cache híbrido)
  const addPlano = async (plano: NovoPlano) => {
    const tempId = `temp-${Date.now()}`;
    try {
      // 1. Atualiza cache local com id temporário (para evitar warning de key prop)
      setPlanos(prev => [...prev, { ...plano, id: tempId, ativo: plano.ativo ?? 'true' }]);

      // 2. Mapeia para formato do backend e salva
      const backendData = mapFrontendToBackend(plano, modalities);
      await apiCreatePlano(backendData);

      // 3. Recarrega do servidor (garante sincronização)
      await refreshPlanos();
    } catch (error) {
      console.error('❌ Erro ao adicionar plano:', error);
      // Reverte cache local em caso de erro
      await refreshPlanos();
      throw error;
    }
  };

  // Atualiza plano (cache híbrido)
  const updatePlano = async (id: string, plano: Plano) => {
    try {
      // 1. Atualiza cache local (rápido)
      setPlanos(prev => prev.map(p => p.id === id ? plano : p));

      // 2. Mapeia para formato do backend e salva
      const backendData = mapFrontendToBackend(plano, modalities);
      await apiUpdatePlano(id, backendData);

      // 3. Recarrega do servidor (garante sincronização)
      await refreshPlanos();
    } catch (error) {
      console.error('❌ Erro ao atualizar plano:', error);
      // Reverte cache local em caso de erro
      await refreshPlanos();
      throw error;
    }
  };

  // Deleta (arquiva) plano (cache híbrido)
  const deletePlano = async (id: string) => {
    try {
      // 1. Atualiza cache local (rápido)
      setPlanos(prev => prev.filter(p => p.id !== id));

      // 2. Arquiva no servidor (soft delete)
      await apiArchivePlano(id);

      // 3. Recarrega do servidor (garante sincronização)
      await refreshPlanos();
    } catch (error) {
      console.error('❌ Erro ao arquivar plano:', error);
      // Reverte cache local em caso de erro
      await refreshPlanos();
      throw error;
    }
  };

  return (
    <DataContext.Provider
      value={{
        planos,
        membros,
        pagamentos,
        treinadores,
        modalities,
        loading,
        refreshPlanos,
        refreshMembros,
        refreshPagamentos,
        refreshTreinadores,
        refreshModalities,
        addPlano,
        updatePlano,
        deletePlano
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
