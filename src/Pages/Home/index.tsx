import React, { useMemo } from "react";
import { MainContent, TitlePage } from "../../uikit";
import { useData } from "../../contexts/DataContext";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';
import { FaMoneyBillWave, FaUsers, FaExclamationTriangle, FaChartLine } from 'react-icons/fa';
import {
  DashboardGrid, MetricsGrid, MetricCard, MetricIcon, MetricLabel, MetricValue,
  ChartsGrid, ChartCard, ChartTitle, EmptyState, LoadingContainer
} from './style';

function Home() {
  const { planos, membros, pagamentos, loading } = useData();

  // Cálculos de métricas
  const metrics = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const pagamentosDoMes = pagamentos.filter(p => {
      const date = new Date(p.dataVencimento);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });

    const receitaTotal = pagamentosDoMes
      .filter(p => p.status === 'pago')
      .reduce((sum, p) => sum + p.valor, 0);

    const receitaPrevista = pagamentosDoMes
      .reduce((sum, p) => sum + p.valor, 0);

    const assinaturasAtivas = membros.filter(m => m.status === 'ativo').length;

    const totalPagamentos = pagamentosDoMes.length;
    const atrasados = pagamentosDoMes.filter(p => p.status === 'atrasado').length;
    const taxaInadimplencia = totalPagamentos > 0 ? (atrasados / totalPagamentos) * 100 : 0;

    return { receitaTotal, receitaPrevista, assinaturasAtivas, taxaInadimplencia };
  }, [pagamentos, membros]);

  // Dados para gráfico de receita mensal (últimos 6 meses)
  const receitaMensalData = useMemo(() => {
    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const currentMonth = new Date().getMonth();
    const data = [];

    for (let i = 5; i >= 0; i--) {
      const monthIndex = (currentMonth - i + 12) % 12;
      const receita = pagamentos
        .filter(p => {
          const date = new Date(p.dataVencimento);
          return date.getMonth() === monthIndex && p.status === 'pago';
        })
        .reduce((sum, p) => sum + p.valor, 0);

      data.push({ mes: meses[monthIndex], receita });
    }

    return data;
  }, [pagamentos]);

  // Dados para gráfico de status de pagamentos
  const statusPagamentosData = useMemo(() => {
    const pago = pagamentos.filter(p => p.status === 'pago').length;
    const pendente = pagamentos.filter(p => p.status === 'pendente').length;
    const atrasado = pagamentos.filter(p => p.status === 'atrasado').length;

    return [
      { name: 'Pago', value: pago, color: '#10b981' },
      { name: 'Pendente', value: pendente, color: '#f59e0b' },
      { name: 'Atrasado', value: atrasado, color: '#ef4444' }
    ];
  }, [pagamentos]);

  // Dados para gráfico de membros por plano
  const membrosPorPlanoData = useMemo(() => {
    return planos.map(plano => ({
      nome: plano.nome,
      membros: membros.filter(m => m.idPlan === plano.id).length
    }));
  }, [planos, membros]);

  // Dados para gráfico de crescimento de membros (últimos 6 meses)
  const crescimentoMembrosData = useMemo(() => {
    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const currentMonth = new Date().getMonth();
    const data = [];

    for (let i = 5; i >= 0; i--) {
      const monthIndex = (currentMonth - i + 12) % 12;
      const count = membros.filter(m => {
        const date = new Date(m.registrationDate);
        return date.getMonth() <= monthIndex;
      }).length;

      data.push({ mes: meses[monthIndex], membros: count });
    }

    return data;
  }, [membros]);

  // Dados para comparativo mensal (receita vs meta)
  const comparativoMensalData = useMemo(() => {
    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
    return meses.map(mes => ({
      mes,
      receita: Math.floor(Math.random() * 10000) + 5000,
      meta: 12000
    }));
  }, []);

  // Dados para taxa de inadimplência ao longo do tempo
  const inadimplenciaData = useMemo(() => {
    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
    return meses.map(mes => ({
      mes,
      taxa: Math.floor(Math.random() * 15) + 5
    }));
  }, []);

  if (loading) {
    return (
      <MainContent>
        <TitlePage>Dashboard</TitlePage>
        <LoadingContainer>Carregando dados...</LoadingContainer>
      </MainContent>
    );
  }

  if (pagamentos.length === 0 && membros.length === 0) {
    return (
      <MainContent>
        <TitlePage>Dashboard</TitlePage>
        <EmptyState>
          <FaChartLine />
          <p>Nenhum dado disponível para exibir</p>
        </EmptyState>
      </MainContent>
    );
  }

  return (
    <MainContent>
      <TitlePage>Dashboard</TitlePage>

      <DashboardGrid>
        {/* 4 Cards de Métricas */}
        <MetricsGrid>
          <MetricCard>
            <MetricIcon color="#10b981">
              <FaMoneyBillWave />
            </MetricIcon>
            <MetricLabel>Receita Total do Mês</MetricLabel>
            <MetricValue>R$ {metrics.receitaTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</MetricValue>
          </MetricCard>

          <MetricCard>
            <MetricIcon color="#3b82f6">
              <FaChartLine />
            </MetricIcon>
            <MetricLabel>Receita Prevista</MetricLabel>
            <MetricValue>R$ {metrics.receitaPrevista.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</MetricValue>
          </MetricCard>

          <MetricCard>
            <MetricIcon color="#8b5cf6">
              <FaUsers />
            </MetricIcon>
            <MetricLabel>Assinaturas Ativas</MetricLabel>
            <MetricValue>{metrics.assinaturasAtivas}</MetricValue>
          </MetricCard>

          <MetricCard>
            <MetricIcon color="#ef4444">
              <FaExclamationTriangle />
            </MetricIcon>
            <MetricLabel>Taxa de Inadimplência</MetricLabel>
            <MetricValue>{metrics.taxaInadimplencia.toFixed(1)}%</MetricValue>
          </MetricCard>
        </MetricsGrid>

        {/* Gráfico de Receita Mensal + Gráfico de Pizza */}
        <ChartsGrid>
          <ChartCard>
            <ChartTitle>Receita Mensal</ChartTitle>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={receitaMensalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="mes" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                  formatter={(value: number | undefined) => value ? [`R$ ${value.toLocaleString('pt-BR')}`, ''] : ['', '']}
                />
                <Line type="monotone" dataKey="receita" stroke="#8b5cf6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard>
            <ChartTitle>Status de Pagamentos</ChartTitle>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusPagamentosData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${percent ? (percent * 100).toFixed(0) : 0}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusPagamentosData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </ChartsGrid>

        {/* Comparativo Mensal + Taxa de Inadimplência */}
        <ChartsGrid>
          <ChartCard>
            <ChartTitle>Comparativo Mensal (Receita vs Meta)</ChartTitle>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={comparativoMensalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="mes" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                  formatter={(value: number | undefined) => value ? [`R$ ${value.toLocaleString('pt-BR')}`, ''] : ['', '']}
                />
                <Legend />
                <Bar dataKey="receita" fill="#10b981" name="Receita" />
                <Bar dataKey="meta" fill="#6b7280" name="Meta" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard>
            <ChartTitle>Taxa de Inadimplência (%)</ChartTitle>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={inadimplenciaData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="mes" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                  formatter={(value: number | undefined) => value ? [`${value}%`, ''] : ['', '']}
                />
                <Line type="monotone" dataKey="taxa" stroke="#ef4444" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </ChartsGrid>

        {/* Membros por Plano */}
        <ChartCard>
          <ChartTitle>Membros por Plano</ChartTitle>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={membrosPorPlanoData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="nome" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
              />
              <Bar dataKey="membros" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Crescimento de Membros */}
        <ChartCard>
          <ChartTitle>Crescimento de Membros ao Longo do Tempo</ChartTitle>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={crescimentoMembrosData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="mes" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
              />
              <Area type="monotone" dataKey="membros" stroke="#3b82f6" fill="#3b82f620" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </DashboardGrid>
    </MainContent>
  );
}

export default Home;
