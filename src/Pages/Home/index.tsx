import { useMemo, useState, useCallback } from "react";
import { MainContent, TitlePage } from "../../uikit";
import { useDashboard } from "../../hooks/useDashboard";
import type { TenantGoal } from "../../axios";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';
import { FaMoneyBillWave, FaUsers, FaExclamationTriangle, FaChartLine, FaBullseye, FaPlus, FaEdit, FaTrash, FaTimes } from 'react-icons/fa';
import {
  DashboardGrid, MetricsGrid, MetricCard, MetricIcon, MetricLabel, MetricValue,
  ChartsGrid, ChartCard, ChartTitle, EmptyState, LoadingContainer,
  GoalsSection, GoalsSectionHeader, GoalsSectionTitle, AddGoalButton,
  GoalsList, GoalCard, GoalCardHeader, GoalPeriod, GoalActions, GoalActionButton,
  GoalInfo, GoalInfoItem, GoalInfoLabel, GoalInfoValue,
  ModalOverlay, ModalContent, ModalHeader, ModalTitle, ModalCloseButton,
  ModalForm, FormGroup, FormLabel, FormInput, FormSelect, FormRow, ModalActions, ModalButton
} from './style';

// Helpers para formatação
const formatCurrency = (cents: number) => {
  return (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

const formatPercent = (value: number | null | undefined) => {
  if (value === null || value === undefined) return '0%';
  return `${value.toFixed(1)}%`;
};

// Mapeamento de status para português
const statusMap: Record<string, { label: string; color: string }> = {
  'CONFIRMED': { label: 'Confirmado', color: '#10b981' },
  'MANUAL': { label: 'Manual', color: '#22c55e' },
  'PENDING': { label: 'Pendente', color: '#f59e0b' },
  'OVERDUE': { label: 'Atrasado', color: '#ef4444' },
  'CANCELLED': { label: 'Cancelado', color: '#6b7280' },
  'REFUNDED': { label: 'Reembolsado', color: '#8b5cf6' }
};

// Nomes dos meses em português
const monthNames = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

function Home() {
  const {
    summary,
    charts,
    goals,
    currentGoal,
    loadingSummary,
    loadingCharts,
    loadingGoals,
    errorSummary,
    errorCharts,
    addGoal,
    editGoal,
    removeGoal
  } = useDashboard();

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<TenantGoal | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Form state
  const [formYear, setFormYear] = useState(new Date().getFullYear());
  const [formMonth, setFormMonth] = useState(new Date().getMonth() + 1);
  const [formRevenue, setFormRevenue] = useState('');
  const [formMembers, setFormMembers] = useState('');

  // Open modal for creating
  const handleOpenCreateModal = useCallback(() => {
    setEditingGoal(null);
    setFormYear(new Date().getFullYear());
    setFormMonth(new Date().getMonth() + 1);
    setFormRevenue('');
    setFormMembers('');
    setIsModalOpen(true);
  }, []);

  // Open modal for editing
  const handleOpenEditModal = useCallback((goal: TenantGoal) => {
    setEditingGoal(goal);
    setFormYear(goal.year);
    setFormMonth(goal.month);
    setFormRevenue((goal.revenueCents / 100).toString());
    setFormMembers(goal.membersCount?.toString() || '');
    setIsModalOpen(true);
  }, []);

  // Close modal
  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingGoal(null);
  }, []);

  // Submit form
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const revenueCents = Math.round(parseFloat(formRevenue) * 100);
      const membersCount = formMembers ? parseInt(formMembers) : undefined;

      if (editingGoal) {
        await editGoal(editingGoal.id, { revenueCents, membersCount: membersCount || null });
      } else {
        await addGoal({ year: formYear, month: formMonth, revenueCents, membersCount });
      }
      handleCloseModal();
    } catch (err) {
      console.error('Erro ao salvar meta:', err);
    } finally {
      setIsSaving(false);
    }
  }, [formYear, formMonth, formRevenue, formMembers, editingGoal, addGoal, editGoal, handleCloseModal]);

  // Delete goal
  const handleDelete = useCallback(async (goal: TenantGoal) => {
    if (window.confirm(`Excluir meta de ${monthNames[goal.month - 1]}/${goal.year}?`)) {
      try {
        await removeGoal(goal.id);
      } catch (err) {
        console.error('Erro ao excluir meta:', err);
      }
    }
  }, [removeGoal]);

  const isLoading = loadingSummary || loadingCharts;
  const hasError = errorSummary || errorCharts;
  const hasData = summary || charts;

  // Formata período para exibição (YYYY-MM -> Mês abreviado)
  const formatPeriod = (period: string) => {
    const [year, month] = period.split('-');
    const monthIndex = parseInt(month) - 1;
    return `${monthNames[monthIndex]?.substring(0, 3)}/${year?.substring(2)}`;
  };

  // Formata dados de receita mensal para o gráfico
  const receitaMensalData = useMemo(() => {
    if (!charts?.revenueMonthly) return [];
    return charts.revenueMonthly.map(item => ({
      mes: formatPeriod(item.period),
      receita: item.revenueCents / 100
    }));
  }, [charts?.revenueMonthly]);

  // Formata dados de status de pagamentos para o gráfico de pizza
  const statusPagamentosData = useMemo(() => {
    if (!charts?.paymentStatus) return [];
    return charts.paymentStatus.map(item => ({
      name: statusMap[item.status]?.label || item.status,
      value: item.count,
      color: statusMap[item.status]?.color || '#6b7280'
    }));
  }, [charts?.paymentStatus]);

  // Formata dados de membros por plano
  const membrosPorPlanoData = useMemo(() => {
    if (!charts?.membersByPlan) return [];
    return charts.membersByPlan.map(item => ({
      nome: item.planName,
      membros: item.count
    }));
  }, [charts?.membersByPlan]);

  // Formata dados de crescimento de membros
  const crescimentoMembrosData = useMemo(() => {
    if (!charts?.growth) return [];
    return charts.growth.map(item => ({
      mes: formatPeriod(item.period),
      novos: item.newMembers,
      total: item.totalActive,
      cancelados: item.churnedMembers
    }));
  }, [charts?.growth]);

  // Dados de comparativo (receita vs meta) - usando dados do backend
  const comparativoMensalData = useMemo(() => {
    if (!charts?.revenueVsGoal) return [];
    return charts.revenueVsGoal.map(item => ({
      mes: formatPeriod(item.period),
      receita: item.revenueCents / 100,
      meta: item.goalCents / 100
    }));
  }, [charts?.revenueVsGoal]);

  // Dados de taxa de inadimplência
  const inadimplenciaData = useMemo(() => {
    if (!charts?.delinquencyRate) return [];
    return charts.delinquencyRate.map(item => ({
      mes: formatPeriod(item.period),
      taxa: item.rate,
      atrasados: item.overdueCount,
      total: item.totalCount
    }));
  }, [charts?.delinquencyRate]);

  // Dados de métodos de pagamento
  const metodosPagamentoData = useMemo(() => {
    if (!charts?.paymentMethods) return [];
    const methodLabels: Record<string, string> = {
      'PIX': 'PIX',
      'CREDIT_CARD': 'Cartão de Crédito',
      'BOLETO': 'Boleto',
      'DEBIT_ACCOUNT': 'Débito em Conta'
    };
    const methodColors: Record<string, string> = {
      'PIX': '#10b981',
      'CREDIT_CARD': '#3b82f6',
      'BOLETO': '#f59e0b',
      'DEBIT_ACCOUNT': '#8b5cf6'
    };
    return charts.paymentMethods.map(item => ({
      name: methodLabels[item.method] || item.method,
      value: item.count,
      color: methodColors[item.method] || '#6b7280',
      receita: item.revenueCents / 100
    }));
  }, [charts?.paymentMethods]);

  if (isLoading) {
    return (
      <MainContent>
        <TitlePage>Dashboard</TitlePage>
        <LoadingContainer>Carregando dados...</LoadingContainer>
      </MainContent>
    );
  }

  if (hasError) {
    return (
      <MainContent>
        <TitlePage>Dashboard</TitlePage>
        <EmptyState>
          <FaExclamationTriangle />
          <p>Erro ao carregar dados: {errorSummary || errorCharts}</p>
        </EmptyState>
      </MainContent>
    );
  }

  if (!hasData) {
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
        {/* Seção de Metas */}
        <GoalsSection>
          <GoalsSectionHeader>
            <GoalsSectionTitle>
              <FaBullseye /> Metas Mensais
            </GoalsSectionTitle>
            <AddGoalButton onClick={handleOpenCreateModal} disabled={loadingGoals}>
              <FaPlus /> Definir Meta
            </AddGoalButton>
          </GoalsSectionHeader>

          {goals.length > 0 ? (
            <GoalsList>
              {goals.map(goal => (
                <GoalCard key={goal.id}>
                  <GoalCardHeader>
                    <GoalPeriod>{monthNames[goal.month - 1]}/{goal.year}</GoalPeriod>
                    <GoalActions>
                      <GoalActionButton variant="edit" onClick={() => handleOpenEditModal(goal)} title="Editar">
                        <FaEdit />
                      </GoalActionButton>
                      <GoalActionButton variant="delete" onClick={() => handleDelete(goal)} title="Excluir">
                        <FaTrash />
                      </GoalActionButton>
                    </GoalActions>
                  </GoalCardHeader>
                  <GoalInfo>
                    <GoalInfoItem>
                      <GoalInfoLabel>Meta de Receita</GoalInfoLabel>
                      <GoalInfoValue>{formatCurrency(goal.revenueCents)}</GoalInfoValue>
                    </GoalInfoItem>
                    {goal.membersCount && (
                      <GoalInfoItem>
                        <GoalInfoLabel>Meta de Membros</GoalInfoLabel>
                        <GoalInfoValue>{goal.membersCount}</GoalInfoValue>
                      </GoalInfoItem>
                    )}
                  </GoalInfo>
                </GoalCard>
              ))}
            </GoalsList>
          ) : (
            <EmptyState>
              <FaBullseye />
              <p>Nenhuma meta definida. Clique em "Definir Meta" para começar.</p>
            </EmptyState>
          )}
        </GoalsSection>

        {/* 4 Cards de Métricas */}
        <MetricsGrid>
          <MetricCard>
            <MetricIcon color="#10b981">
              <FaMoneyBillWave />
            </MetricIcon>
            <MetricLabel>Receita Total do Mês</MetricLabel>
            <MetricValue>
              {summary ? formatCurrency(summary.totalRevenueCents) : 'R$ 0,00'}
            </MetricValue>
          </MetricCard>

          <MetricCard>
            <MetricIcon color="#3b82f6">
              <FaChartLine />
            </MetricIcon>
            <MetricLabel>Receita Prevista</MetricLabel>
            <MetricValue>
              {summary ? formatCurrency(summary.expectedRevenueCents) : 'R$ 0,00'}
            </MetricValue>
          </MetricCard>

          <MetricCard>
            <MetricIcon color="#8b5cf6">
              <FaUsers />
            </MetricIcon>
            <MetricLabel>Assinaturas Ativas</MetricLabel>
            <MetricValue>{summary?.activeSubscriptions || 0}</MetricValue>
          </MetricCard>

          <MetricCard>
            <MetricIcon color="#ef4444">
              <FaExclamationTriangle />
            </MetricIcon>
            <MetricLabel>Taxa de Inadimplência</MetricLabel>
            <MetricValue>{summary ? formatPercent(summary.delinquencyRate) : '0%'}</MetricValue>
          </MetricCard>
        </MetricsGrid>

        {/* Card de Meta (se existir) */}
        {currentGoal && summary && (
          <MetricsGrid>
            <MetricCard>
              <MetricIcon color="#f59e0b">
                <FaBullseye />
              </MetricIcon>
              <MetricLabel>Meta de Receita</MetricLabel>
              <MetricValue>{formatCurrency(currentGoal.revenueCents)}</MetricValue>
            </MetricCard>

            <MetricCard>
              <MetricIcon color={summary.totalRevenueCents >= currentGoal.revenueCents ? "#10b981" : "#f59e0b"}>
                <FaChartLine />
              </MetricIcon>
              <MetricLabel>Progresso da Meta</MetricLabel>
              <MetricValue>
                {formatPercent(currentGoal.revenueCents > 0
                  ? (summary.totalRevenueCents / currentGoal.revenueCents) * 100
                  : 0)}
              </MetricValue>
            </MetricCard>

            {currentGoal.membersCount && (
              <>
                <MetricCard>
                  <MetricIcon color="#8b5cf6">
                    <FaUsers />
                  </MetricIcon>
                  <MetricLabel>Meta de Membros</MetricLabel>
                  <MetricValue>{currentGoal.membersCount}</MetricValue>
                </MetricCard>

                <MetricCard>
                  <MetricIcon color={summary.activeSubscriptions >= currentGoal.membersCount ? "#10b981" : "#f59e0b"}>
                    <FaUsers />
                  </MetricIcon>
                  <MetricLabel>Progresso Membros</MetricLabel>
                  <MetricValue>
                    {formatPercent(currentGoal.membersCount > 0
                      ? (summary.activeSubscriptions / currentGoal.membersCount) * 100
                      : 0)}
                  </MetricValue>
                </MetricCard>
              </>
            )}
          </MetricsGrid>
        )}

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

        {/* Comparativo Mensal (Receita vs Meta) */}
        {currentGoal && (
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
          </ChartsGrid>
        )}

        {/* Membros por Plano */}
        {membrosPorPlanoData.length > 0 && (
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
        )}

        {/* Crescimento de Membros */}
        {crescimentoMembrosData.length > 0 && (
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
                <Legend />
                <Area type="monotone" dataKey="total" stroke="#3b82f6" fill="#3b82f620" name="Total Ativos" />
                <Area type="monotone" dataKey="novos" stroke="#10b981" fill="#10b98120" name="Novos" />
                <Area type="monotone" dataKey="cancelados" stroke="#ef4444" fill="#ef444420" name="Cancelados" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {/* Taxa de Inadimplência ao Longo do Tempo */}
        {inadimplenciaData.length > 0 && (
          <ChartCard>
            <ChartTitle>Taxa de Inadimplência ao Longo do Tempo</ChartTitle>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={inadimplenciaData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="mes" stroke="#888" />
                <YAxis stroke="#888" unit="%" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                  formatter={(value: number, name: string) => {
                    if (name === 'taxa') return [`${value.toFixed(1)}%`, 'Taxa'];
                    return [value, name === 'atrasados' ? 'Atrasados' : 'Total'];
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="taxa" stroke="#ef4444" strokeWidth={3} name="Taxa %" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {/* Métodos de Pagamento */}
        {metodosPagamentoData.length > 0 && (
          <ChartCard>
            <ChartTitle>Distribuição por Método de Pagamento</ChartTitle>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={metodosPagamentoData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${percent ? (percent * 100).toFixed(0) : 0}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {metodosPagamentoData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                  formatter={(value: number, name: string, props: any) => {
                    const data = props.payload;
                    return [`${value} membros (R$ ${data.receita.toLocaleString('pt-BR')})`, data.name];
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        )}
      </DashboardGrid>

      {/* Modal de Criar/Editar Meta */}
      {isModalOpen && (
        <ModalOverlay onClick={handleCloseModal}>
          <ModalContent onClick={e => e.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>{editingGoal ? 'Editar Meta' : 'Definir Nova Meta'}</ModalTitle>
              <ModalCloseButton onClick={handleCloseModal}>
                <FaTimes />
              </ModalCloseButton>
            </ModalHeader>

            <ModalForm onSubmit={handleSubmit}>
              <FormRow>
                <FormGroup>
                  <FormLabel>Ano</FormLabel>
                  <FormSelect
                    value={formYear}
                    onChange={e => setFormYear(parseInt(e.target.value))}
                    disabled={!!editingGoal}
                  >
                    {[new Date().getFullYear() - 1, new Date().getFullYear(), new Date().getFullYear() + 1].map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </FormSelect>
                </FormGroup>

                <FormGroup>
                  <FormLabel>Mês</FormLabel>
                  <FormSelect
                    value={formMonth}
                    onChange={e => setFormMonth(parseInt(e.target.value))}
                    disabled={!!editingGoal}
                  >
                    {monthNames.map((name, index) => (
                      <option key={index + 1} value={index + 1}>{name}</option>
                    ))}
                  </FormSelect>
                </FormGroup>
              </FormRow>

              <FormGroup>
                <FormLabel>Meta de Receita (R$)</FormLabel>
                <FormInput
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="Ex: 10000.00"
                  value={formRevenue}
                  onChange={e => setFormRevenue(e.target.value)}
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel>Meta de Membros (opcional)</FormLabel>
                <FormInput
                  type="number"
                  min="0"
                  placeholder="Ex: 100"
                  value={formMembers}
                  onChange={e => setFormMembers(e.target.value)}
                />
              </FormGroup>

              <ModalActions>
                <ModalButton type="button" variant="secondary" onClick={handleCloseModal}>
                  Cancelar
                </ModalButton>
                <ModalButton type="submit" variant="primary" disabled={isSaving || !formRevenue}>
                  {isSaving ? 'Salvando...' : (editingGoal ? 'Salvar Alterações' : 'Criar Meta')}
                </ModalButton>
              </ModalActions>
            </ModalForm>
          </ModalContent>
        </ModalOverlay>
      )}
    </MainContent>
  );
}

export default Home;
