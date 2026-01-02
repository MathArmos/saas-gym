import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { getPlanos, getMembros, getPagamentos, getTreinadores, createPlano, updatePlano as apiUpdatePlano, deletePlano as apiDeletePlano } from '../axios';
import { useAuth } from '../hooks/useAuth';

interface Plano {
  id: string;
  nome: string;
  descricao: string;
  valorCentavos: string;
  intervalo: string;
  diasTeste: string;
  ativo: string;
  categoria: string;
}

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
  loading: boolean;
  refreshPlanos: () => Promise<void>;
  refreshMembros: () => Promise<void>;
  refreshPagamentos: () => Promise<void>;
  refreshTreinadores: () => Promise<void>;
  addPlano: (plano: Plano) => Promise<void>;
  updatePlano: (id: string, plano: Plano) => Promise<void>;
  deletePlano: (id: string) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [planos, setPlanos] = useState<Plano[]>([]);
  const [membros, setMembros] = useState<Membro[]>([]);
  const [pagamentos, setPagamentos] = useState<Pagamento[]>([]);
  const [treinadores, setTreinadores] = useState<Treinador[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  // Carrega dados apenas se autenticado
  useEffect(() => {
    if (isAuthenticated) {
      loadInitialData();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      const [planosData, membrosData, pagamentosData, treinadoresData] = await Promise.all([
        getPlanos(),
        getMembros(),
        getPagamentos(),
        getTreinadores()
      ]);
      setPlanos(planosData);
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
      const data = await getPlanos();
      setPlanos(data);
      console.log('🔄 Planos atualizados');
    } catch (error) {
      console.error('❌ Erro ao atualizar planos:', error);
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
  const addPlano = async (plano: Plano) => {
    try {
      // 1. Atualiza cache local (rápido)
      setPlanos(prev => [...prev, plano]);
      
      // 2. Salva no servidor
      await createPlano(plano);
      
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
      
      // 2. Salva no servidor
      await apiUpdatePlano(id, plano);
      
      // 3. Recarrega do servidor (garante sincronização)
      await refreshPlanos();
    } catch (error) {
      console.error('❌ Erro ao atualizar plano:', error);
      // Reverte cache local em caso de erro
      await refreshPlanos();
      throw error;
    }
  };

  // Deleta plano (cache híbrido)
  const deletePlano = async (id: string) => {
    try {
      // 1. Atualiza cache local (rápido)
      setPlanos(prev => prev.filter(p => p.id !== id));
      
      // 2. Deleta no servidor
      await apiDeletePlano(id);
      
      // 3. Recarrega do servidor (garante sincronização)
      await refreshPlanos();
    } catch (error) {
      console.error('❌ Erro ao deletar plano:', error);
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
        loading,
        refreshPlanos,
        refreshMembros,
        refreshPagamentos,
        refreshTreinadores,
        addPlano,
        updatePlano,
        deletePlano
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData deve ser usado dentro de DataProvider');
  }
  return context;
};
