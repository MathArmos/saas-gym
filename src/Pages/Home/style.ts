import styled from 'styled-components';

export const DashboardGrid = styled.div`
  display: grid;
  gap: 24px;
  font-family: 'Poppins', sans-serif;
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
`;

export const MetricCard = styled.div<{ $dark?: boolean }>`
  background: ${({ theme, $dark }) => $dark ? theme.darkCard : theme.cardBg};
  border-radius: 16px;
  padding: 24px;
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme, $dark }) => $dark ? 'transparent' : theme.border};
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadowSoft};
  }
`;

export const MetricIcon = styled.div<{ color: string; $dark?: boolean }>`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ color, $dark }) => $dark ? 'rgba(255,255,255,0.15)' : `${color}20`};
  color: ${({ color, $dark }) => $dark ? '#FFFFFF' : color};
  font-size: 24px;
  margin-bottom: 16px;
`;

export const MetricLabel = styled.div<{ $dark?: boolean }>`
  font-size: 14px;
  font-weight: 400;
  color: ${({ theme, $dark }) => $dark ? 'rgba(255,255,255,0.65)' : theme.textSecondary};
  margin-bottom: 8px;
`;

export const MetricValue = styled.div<{ $dark?: boolean }>`
  font-size: 32px;
  font-weight: 700;
  color: ${({ theme, $dark }) => $dark ? theme.textInverse : theme.text};
`;

export const MetricBadge = styled.span<{ variant: 'positive' | 'negative' }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  margin-top: 8px;
  background: ${({ variant, theme }) => variant === 'positive' ? theme.successBg : theme.errorBg};
  color: ${({ variant, theme }) => variant === 'positive' ? theme.success : theme.error};
`;

export const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 24px;
  margin-bottom: 24px;

  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

export const ChartCard = styled.div`
  background: ${({ theme }) => theme.cardBg};
  border-radius: 16px;
  padding: 24px;
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme }) => theme.border};
  border-left: 3px solid ${({ theme }) => theme.accent};
  transition: box-shadow 0.2s ease, transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadow};
  }
`;

export const ChartTitle = styled.h3`
  font-size: 15px;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin: 0;
  letter-spacing: -0.01em;
  font-family: 'Poppins', sans-serif;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: ${({ theme }) => theme.textMuted};

  svg {
    font-size: 48px;
    margin-bottom: 16px;
  }

  p {
    font-size: 16px;
    margin: 0;
  }
`;

export const LoadingContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  color: ${({ theme }) => theme.textSecondary};
  font-size: 18px;
`;

// ========================================
// GOALS SECTION
// ========================================

export const GoalsSection = styled.div`
  margin-bottom: 24px;
`;

export const GoalsSectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

export const GoalsSectionTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const AddGoalButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.textInverse};
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.85;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const GoalsList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
`;

export const GoalCard = styled.div`
  background: ${({ theme }) => theme.cardBg};
  border-radius: 16px;
  padding: 20px;
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme }) => theme.border};
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const GoalCardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
`;

export const GoalPeriod = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.textSecondary};
  background: ${({ theme }) => theme.border};
  padding: 4px 10px;
  border-radius: 20px;
  letter-spacing: 0.02em;
`;

export const GoalActions = styled.div`
  display: flex;
  gap: 8px;
`;

export const GoalActionButton = styled.button<{ variant?: 'edit' | 'delete' }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;

  ${({ variant, theme }) => variant === 'delete' ? `
    background: ${theme.errorBg};
    color: ${theme.error};
    &:hover {
      opacity: 0.75;
    }
  ` : `
    background: ${theme.border};
    color: ${theme.textSecondary};
    &:hover {
      background: ${theme.accent};
      color: ${theme.textInverse};
    }
  `}
`;

export const GoalInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const GoalInfoItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const GoalInfoLabel = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.textSecondary};
`;

export const GoalInfoValue = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
`;

// ========================================
// MODAL
// ========================================

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

export const ModalContent = styled.div`
  background: ${({ theme }) => theme.cardBg};
  border-radius: 16px;
  padding: 24px;
  width: 100%;
  max-width: 450px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3);
  border: 1px solid ${({ theme }) => theme.border};
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

export const ModalTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  margin: 0;
`;

export const ModalCloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.textSecondary};
  cursor: pointer;
  border-radius: 8px;
  font-size: 20px;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.border};
    color: ${({ theme }) => theme.text};
  }
`;

export const ModalForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const FormLabel = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
`;

export const FormInput = styled.input`
  padding: 12px 14px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.accent};
  }

  &::placeholder {
    color: ${({ theme }) => theme.textMuted};
  }
`;

export const FormSelect = styled.select`
  padding: 12px 14px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.accent};
  }
`;

export const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;

export const ModalActions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 8px;
`;

export const ModalButton = styled.button<{ variant?: 'primary' | 'secondary' }>`
  flex: 1;
  padding: 12px 20px;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  ${({ variant, theme }) => variant === 'primary' ? `
    background: ${theme.accent};
    color: ${theme.textInverse};
    &:hover {
      opacity: 0.85;
    }
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  ` : `
    background: transparent;
    color: ${theme.textSecondary};
    border: 1px solid ${theme.border};
    &:hover {
      border-color: ${theme.accent};
      color: ${theme.text};
    }
  `}
`;

// ========================================
// DONUT CHART LEGEND
// ========================================

export const DonutChartWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

export const DonutChartArea = styled.div`
  flex: 0 0 55%;
  position: relative;
`;

export const DonutLegendList = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
`;

export const DonutLegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const DonutLegendBullet = styled.span<{ $color: string }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  flex-shrink: 0;
`;

export const DonutLegendLabel = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.textSecondary};
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const DonutLegendPercent = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  white-space: nowrap;
`;

// ========================================
// 📊 CHART HEADER
// ========================================

export const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
`;

export const ChartSubtitleText = styled.span`
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme }) => theme.textMuted};
  font-family: 'Poppins', sans-serif;
  letter-spacing: 0.02em;
  margin-top: 2px;
`;

// ========================================
// 🎨 CHART TOKENS — design system centralizado
// ========================================

type ChartTheme = {
  accent: string;
  textMuted: string;
  border: string;
  success: string;
  error: string;
};

export const getChartTokens = (theme: ChartTheme) => ({
  colors: {
    primary: theme.accent,
    secondary: theme.textMuted,
    success: theme.success,
    error: theme.error,
    warning: '#F59E0B',
    neutral: '#9CA3AF',
  },
  axes: {
    stroke: theme.textMuted,
    fontSize: 11,
    tickLine: false as const,
    axisLine: false as const,
  },
  grid: {
    strokeDasharray: '3 3',
    stroke: theme.border,
    vertical: false as const,
  },
  tooltip: {
    contentStyle: {
      backgroundColor: '#111111',
      border: 'none',
      borderRadius: '8px',
      color: '#FFFFFF',
      fontSize: '13px',
      padding: '10px 14px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
    },
  },
  bar: {
    radius: [4, 4, 0, 0] as [number, number, number, number],
    maxBarSize: 40,
  },
  area: {
    strokeWidth: 2,
  },
  line: {
    strokeWidth: 2,
    dot: false as const,
  },
});
