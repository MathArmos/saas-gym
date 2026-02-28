import { useMemo } from "react";
import { useTheme } from 'styled-components';
import { MainContent, TitlePage } from "../../uikit";
import { useDashboard } from "../../hooks/useDashboard";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, Label
} from 'recharts';
import { FaMoneyBillWave, FaUsers, FaExclamationTriangle, FaChartLine } from 'react-icons/fa';
import {
  DashboardGrid, MetricsGrid, MetricCard, MetricIcon, MetricLabel, MetricValue,
  ChartsGrid, ChartCard, ChartTitle, ChartHeader, ChartSubtitleText, EmptyState, LoadingContainer,
  DonutChartWrapper, DonutChartArea, DonutLegendList, DonutLegendItem,
  DonutLegendBullet, DonutLegendLabel, DonutLegendPercent,
  getChartTokens
} from './style';

// Helpers para formatação
const formatCurrency = (cents: number) => {
  return (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

const formatPercent = (value: number | null | undefined) => {
  if (value === null || value === undefined) return '0%';
  return `${value.toFixed(1)}%`;
};

const formatYAxisCurrency = (value: number) =>
  `R$ ${value.toLocaleString('pt-BR')}`;

// Mapeamento de status para português — paleta semântica por tipo de status
const statusMap: Record<string, { label: string; color: string }> = {
  'CONFIRMED': { label: 'Confirmado', color: '#22C55E' },
  'MANUAL':    { label: 'Manual',     color: '#16A34A' },
  'PENDING':   { label: 'Pendente',   color: '#F59E0B' },
  'OVERDUE':   { label: 'Atrasado',   color: '#EF4444' },
  'CANCELLED': { label: 'Cancelado',  color: '#9CA3AF' },
  'REFUNDED':  { label: 'Reembolsado',color: '#6B7280' }
};

// Nomes dos meses em português
const monthNames = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

function Home() {
  const appTheme = useTheme();
  const tokens = useMemo(() => getChartTokens(appTheme), [appTheme]);

  const {
    summary,
    charts,
    loadingSummary,
    loadingCharts,
    errorSummary,
    errorCharts,
  } = useDashboard();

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

  // Formata dados de status de pagamentos para o donut chart
  const statusPagamentosData = useMemo(() => {
    if (!charts?.paymentStatus) return [];
    return charts.paymentStatus.map(item => ({
      name: statusMap[item.status]?.label || item.status,
      value: item.count,
      color: statusMap[item.status]?.color || '#6b7280'
    }));
  }, [charts?.paymentStatus]);

  const totalPayments = useMemo(() =>
    statusPagamentosData.reduce((sum, d) => sum + d.value, 0),
    [statusPagamentosData]
  );

  const dominantStatus = useMemo(() => {
    if (!statusPagamentosData.length) return null;
    const dominant = statusPagamentosData.reduce((a, b) => a.value > b.value ? a : b);
    const percent = totalPayments > 0 ? Math.round((dominant.value / totalPayments) * 100) : 0;
    return { name: dominant.name, percent, color: dominant.color };
  }, [statusPagamentosData, totalPayments]);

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
      'PIX': '#16A34A',
      'CREDIT_CARD': '#111111',
      'BOLETO': '#9CA3AF',
      'DEBIT_ACCOUNT': '#6B7280'
    };
    return charts.paymentMethods.map(item => ({
      name: methodLabels[item.method] || item.method,
      value: item.count,
      color: methodColors[item.method] || '#6b7280',
      receita: item.revenueCents / 100
    }));
  }, [charts?.paymentMethods]);

  const totalMethods = useMemo(() =>
    metodosPagamentoData.reduce((sum, d) => sum + d.value, 0),
    [metodosPagamentoData]
  );

  const dominantMethod = useMemo(() => {
    if (!metodosPagamentoData.length) return null;
    const dominant = metodosPagamentoData.reduce((a, b) => a.value > b.value ? a : b);
    const percent = totalMethods > 0 ? Math.round((dominant.value / totalMethods) * 100) : 0;
    return { name: dominant.name, percent, color: dominant.color };
  }, [metodosPagamentoData, totalMethods]);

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

          <MetricCard $dark>
            <MetricIcon color="#8b5cf6" $dark>
              <FaUsers />
            </MetricIcon>
            <MetricLabel $dark>Assinaturas Ativas</MetricLabel>
            <MetricValue $dark>{summary?.activeSubscriptions || 0}</MetricValue>
          </MetricCard>

          <MetricCard>
            <MetricIcon color="#ef4444">
              <FaExclamationTriangle />
            </MetricIcon>
            <MetricLabel>Taxa de Inadimplência</MetricLabel>
            <MetricValue>{summary ? formatPercent(summary.delinquencyRate) : '0%'}</MetricValue>
          </MetricCard>
        </MetricsGrid>

        {/* Gráfico de Receita Mensal + Gráfico de Pizza */}
        <ChartsGrid>
          <ChartCard>
            <ChartHeader>
              <ChartTitle>Receita Mensal</ChartTitle>
              <ChartSubtitleText>últimos 12 meses</ChartSubtitleText>
            </ChartHeader>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={receitaMensalData} barSize={36}>
                <CartesianGrid strokeDasharray={tokens.grid.strokeDasharray} stroke={tokens.grid.stroke} vertical={tokens.grid.vertical} />
                <XAxis
                  dataKey="mes"
                  stroke={tokens.axes.stroke}
                  tick={{ fontSize: tokens.axes.fontSize }}
                  tickLine={tokens.axes.tickLine}
                  axisLine={tokens.axes.axisLine}
                />
                <YAxis
                  stroke={tokens.axes.stroke}
                  tick={{ fontSize: tokens.axes.fontSize }}
                  tickLine={tokens.axes.tickLine}
                  axisLine={tokens.axes.axisLine}
                  tickFormatter={formatYAxisCurrency}
                  width={85}
                />
                <Tooltip
                  {...tokens.tooltip}
                  formatter={(value) => [`R$ ${Number(value).toLocaleString('pt-BR')}`, 'Receita']}
                  cursor={{ fill: `${tokens.grid.stroke}60` }}
                />
                <Bar dataKey="receita" fill={tokens.colors.primary} radius={tokens.bar.radius} maxBarSize={tokens.bar.maxBarSize} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard>
            <ChartHeader>
              <ChartTitle>Status de Pagamentos</ChartTitle>
              {dominantStatus && (
                <ChartSubtitleText>{dominantStatus.name} · {dominantStatus.percent}%</ChartSubtitleText>
              )}
            </ChartHeader>
            <DonutChartWrapper>
              <DonutChartArea>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie
                      data={statusPagamentosData}
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={100}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {statusPagamentosData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                      <Label
                        content={(props: any) => {
                          const { cx, cy } = props.viewBox ?? {};
                          if (!cx || !cy || !dominantStatus) return null;
                          return (
                            <g>
                              <text x={cx} y={cy - 8} textAnchor="middle" fill={appTheme.textSecondary} fontSize={12}>
                                {dominantStatus.name}
                              </text>
                              <text x={cx} y={cy + 14} textAnchor="middle" fill={appTheme.text} fontSize={22} fontWeight={700}>
                                {dominantStatus.percent}%
                              </text>
                            </g>
                          );
                        }}
                        position="center"
                      />
                    </Pie>
                    <Tooltip
                      {...tokens.tooltip}
                      formatter={(value, name) => [`${Number(value)} pagamentos`, name as string]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </DonutChartArea>
              <DonutLegendList>
                {statusPagamentosData.map(entry => (
                  <DonutLegendItem key={entry.name}>
                    <DonutLegendBullet $color={entry.color} />
                    <DonutLegendLabel>{entry.name}</DonutLegendLabel>
                    <DonutLegendPercent>
                      {totalPayments > 0 ? Math.round((entry.value / totalPayments) * 100) : 0}%
                    </DonutLegendPercent>
                  </DonutLegendItem>
                ))}
              </DonutLegendList>
            </DonutChartWrapper>
          </ChartCard>
        </ChartsGrid>

        {/* Membros por Plano */}
        {membrosPorPlanoData.length > 0 && (
          <ChartCard>
            <ChartHeader>
              <ChartTitle>Membros por Plano</ChartTitle>
            </ChartHeader>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={membrosPorPlanoData}>
                <CartesianGrid strokeDasharray={tokens.grid.strokeDasharray} stroke={tokens.grid.stroke} vertical={tokens.grid.vertical} />
                <XAxis dataKey="nome" stroke={tokens.axes.stroke} tick={{ fontSize: tokens.axes.fontSize }} tickLine={tokens.axes.tickLine} axisLine={tokens.axes.axisLine} />
                <YAxis stroke={tokens.axes.stroke} tick={{ fontSize: tokens.axes.fontSize }} tickLine={tokens.axes.tickLine} axisLine={tokens.axes.axisLine} />
                <Tooltip {...tokens.tooltip} formatter={(value) => [`${Number(value)} membros`, 'Total']} />
                <Bar dataKey="membros" fill={tokens.colors.primary} radius={tokens.bar.radius} maxBarSize={tokens.bar.maxBarSize} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {/* Crescimento de Membros */}
        {crescimentoMembrosData.length > 0 && (
          <ChartCard>
            <ChartHeader>
              <ChartTitle>Crescimento de Membros</ChartTitle>
              <ChartSubtitleText>evolução mensal</ChartSubtitleText>
            </ChartHeader>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={crescimentoMembrosData}>
                <CartesianGrid strokeDasharray={tokens.grid.strokeDasharray} stroke={tokens.grid.stroke} vertical={tokens.grid.vertical} />
                <XAxis dataKey="mes" stroke={tokens.axes.stroke} tick={{ fontSize: tokens.axes.fontSize }} tickLine={tokens.axes.tickLine} axisLine={tokens.axes.axisLine} />
                <YAxis stroke={tokens.axes.stroke} tick={{ fontSize: tokens.axes.fontSize }} tickLine={tokens.axes.tickLine} axisLine={tokens.axes.axisLine} />
                <Tooltip {...tokens.tooltip} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
                <Area type="monotone" dataKey="total" stroke={tokens.colors.primary} strokeWidth={tokens.area.strokeWidth} fill={`${tokens.colors.primary}18`} name="Total Ativos" />
                <Area type="monotone" dataKey="novos" stroke={tokens.colors.success} strokeWidth={tokens.area.strokeWidth} fill={`${tokens.colors.success}18`} name="Novos" />
                <Area type="monotone" dataKey="cancelados" stroke={tokens.colors.error} strokeWidth={tokens.area.strokeWidth} fill={`${tokens.colors.error}18`} name="Cancelados" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {/* Taxa de Inadimplência ao Longo do Tempo */}
        {inadimplenciaData.length > 0 && (
          <ChartCard>
            <ChartHeader>
              <ChartTitle>Taxa de Inadimplência</ChartTitle>
              <ChartSubtitleText>% mensal</ChartSubtitleText>
            </ChartHeader>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={inadimplenciaData}>
                <CartesianGrid strokeDasharray={tokens.grid.strokeDasharray} stroke={tokens.grid.stroke} vertical={tokens.grid.vertical} />
                <XAxis dataKey="mes" stroke={tokens.axes.stroke} tick={{ fontSize: tokens.axes.fontSize }} tickLine={tokens.axes.tickLine} axisLine={tokens.axes.axisLine} />
                <YAxis stroke={tokens.axes.stroke} tick={{ fontSize: tokens.axes.fontSize }} tickLine={tokens.axes.tickLine} axisLine={tokens.axes.axisLine} unit="%" />
                <Tooltip
                  {...tokens.tooltip}
                  formatter={(value, name) => {
                    const v = Number(value);
                    if (name === 'taxa') return [`${v.toFixed(1)}%`, 'Taxa'];
                    return [v, name === 'atrasados' ? 'Atrasados' : 'Total'];
                  }}
                />
                <Line type="monotone" dataKey="taxa" stroke={tokens.colors.error} strokeWidth={tokens.line.strokeWidth} dot={tokens.line.dot} name="Taxa %" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {/* Métodos de Pagamento */}
        {metodosPagamentoData.length > 0 && (
          <ChartCard>
            <ChartHeader>
              <ChartTitle>Métodos de Pagamento</ChartTitle>
              {dominantMethod && (
                <ChartSubtitleText>{dominantMethod.name} · {dominantMethod.percent}%</ChartSubtitleText>
              )}
            </ChartHeader>
            <DonutChartWrapper>
              <DonutChartArea>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie
                      data={metodosPagamentoData}
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={100}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {metodosPagamentoData.map((entry, index) => (
                        <Cell key={`cell-method-${index}`} fill={entry.color} />
                      ))}
                      <Label
                        content={(props: any) => {
                          const { cx, cy } = props.viewBox ?? {};
                          if (!cx || !cy || !dominantMethod) return null;
                          return (
                            <g>
                              <text x={cx} y={cy - 8} textAnchor="middle" fill={appTheme.textSecondary} fontSize={12}>
                                {dominantMethod.name}
                              </text>
                              <text x={cx} y={cy + 14} textAnchor="middle" fill={appTheme.text} fontSize={22} fontWeight={700}>
                                {dominantMethod.percent}%
                              </text>
                            </g>
                          );
                        }}
                        position="center"
                      />
                    </Pie>
                    <Tooltip
                      {...tokens.tooltip}
                      formatter={(value, _name, props: any) => {
                        const data = props.payload;
                        return [`${Number(value)} membros (R$ ${data.receita.toLocaleString('pt-BR')})`, data.name];
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </DonutChartArea>
              <DonutLegendList>
                {metodosPagamentoData.map(entry => (
                  <DonutLegendItem key={entry.name}>
                    <DonutLegendBullet $color={entry.color} />
                    <DonutLegendLabel>{entry.name}</DonutLegendLabel>
                    <DonutLegendPercent>
                      {totalMethods > 0 ? Math.round((entry.value / totalMethods) * 100) : 0}%
                    </DonutLegendPercent>
                  </DonutLegendItem>
                ))}
              </DonutLegendList>
            </DonutChartWrapper>
          </ChartCard>
        )}
      </DashboardGrid>
    </MainContent>
  );
}

export default Home;
