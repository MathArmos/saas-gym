import { useState, useEffect, useCallback } from 'react';
import { useTenant } from './useTenant';
import { useAuth } from './useAuth';
import {
  getDashboardSummary,
  getDashboardCharts,
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal
} from '../axios';
import type {
  DashboardSummary,
  DashboardCharts,
  TenantGoal
} from '../axios';

// Tipos locais para evitar problemas de cache do Vite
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

interface UseDashboardReturn {
  // Data
  summary: DashboardSummary | null;
  charts: DashboardCharts | null;
  goals: TenantGoal[];
  currentGoal: TenantGoal | null;

  // Loading states
  loadingSummary: boolean;
  loadingCharts: boolean;
  loadingGoals: boolean;

  // Error states
  errorSummary: string | null;
  errorCharts: string | null;
  errorGoals: string | null;

  // Actions
  refreshSummary: (year?: number, month?: number) => Promise<void>;
  refreshCharts: (startDate?: string, endDate?: string) => Promise<void>;
  refreshGoals: () => Promise<void>;
  addGoal: (data: CreateGoalData) => Promise<TenantGoal>;
  editGoal: (id: string, data: UpdateGoalData) => Promise<TenantGoal>;
  removeGoal: (id: string) => Promise<void>;
}

export const useDashboard = (): UseDashboardReturn => {
  const { isAuthenticated } = useAuth();
  const { hasTenantSelected, currentTenant } = useTenant();

  // Data states
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [charts, setCharts] = useState<DashboardCharts | null>(null);
  const [goals, setGoals] = useState<TenantGoal[]>([]);

  // Loading states
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [loadingCharts, setLoadingCharts] = useState(false);
  const [loadingGoals, setLoadingGoals] = useState(false);

  // Error states
  const [errorSummary, setErrorSummary] = useState<string | null>(null);
  const [errorCharts, setErrorCharts] = useState<string | null>(null);
  const [errorGoals, setErrorGoals] = useState<string | null>(null);

  // Current month goal
  const currentGoal = goals.find(g => {
    const now = new Date();
    return g.year === now.getFullYear() && g.month === now.getMonth() + 1;
  }) || null;

  // Refresh summary
  const refreshSummary = useCallback(async (year?: number, month?: number) => {
    if (!hasTenantSelected) return;

    setLoadingSummary(true);
    setErrorSummary(null);

    try {
      const data = await getDashboardSummary(year, month);
      setSummary(data);
    } catch (err: unknown) {
      setErrorSummary(err instanceof Error ? err.message : 'Erro ao carregar resumo');
      console.error('Erro ao carregar summary:', err);
    } finally {
      setLoadingSummary(false);
    }
  }, [hasTenantSelected]);

  // Refresh charts
  const refreshCharts = useCallback(async (startDate?: string, endDate?: string) => {
    if (!hasTenantSelected) return;

    setLoadingCharts(true);
    setErrorCharts(null);

    try {
      const data = await getDashboardCharts(startDate, endDate);
      setCharts(data);
    } catch (err: unknown) {
      setErrorCharts(err instanceof Error ? err.message : 'Erro ao carregar gráficos');
      console.error('Erro ao carregar charts:', err);
    } finally {
      setLoadingCharts(false);
    }
  }, [hasTenantSelected]);

  // Refresh goals
  const refreshGoals = useCallback(async () => {
    if (!hasTenantSelected) return;

    setLoadingGoals(true);
    setErrorGoals(null);

    try {
      const data = await getGoals();
      setGoals(data);
    } catch (err: unknown) {
      setErrorGoals(err instanceof Error ? err.message : 'Erro ao carregar metas');
      console.error('Erro ao carregar goals:', err);
    } finally {
      setLoadingGoals(false);
    }
  }, [hasTenantSelected]);

  // Add goal
  const addGoal = useCallback(async (data: CreateGoalData): Promise<TenantGoal> => {
    const newGoal = await createGoal(data);
    setGoals(prev => [newGoal, ...prev]);
    // Refresh summary to update progress
    await refreshSummary(data.year, data.month);
    return newGoal;
  }, [refreshSummary]);

  // Edit goal
  const editGoal = useCallback(async (id: string, data: UpdateGoalData): Promise<TenantGoal> => {
    const updatedGoal = await updateGoal(id, data);
    setGoals(prev => prev.map(g => g.id === id ? updatedGoal : g));
    // Refresh summary to update progress
    await refreshSummary(updatedGoal.year, updatedGoal.month);
    return updatedGoal;
  }, [refreshSummary]);

  // Remove goal
  const removeGoal = useCallback(async (id: string): Promise<void> => {
    await deleteGoal(id);
    setGoals(prev => prev.filter(g => g.id !== id));
    // Refresh summary
    await refreshSummary();
  }, [refreshSummary]);

  // Initial load
  useEffect(() => {
    if (isAuthenticated && hasTenantSelected) {
      refreshSummary();
      refreshCharts();
      refreshGoals();
    }
  }, [isAuthenticated, hasTenantSelected, currentTenant?.id, refreshSummary, refreshCharts, refreshGoals]);

  // Clear data when tenant changes
  useEffect(() => {
    if (!hasTenantSelected) {
      setSummary(null);
      setCharts(null);
      setGoals([]);
    }
  }, [hasTenantSelected]);

  return {
    summary,
    charts,
    goals,
    currentGoal,
    loadingSummary,
    loadingCharts,
    loadingGoals,
    errorSummary,
    errorCharts,
    errorGoals,
    refreshSummary,
    refreshCharts,
    refreshGoals,
    addGoal,
    editGoal,
    removeGoal
  };
};

export default useDashboard;
