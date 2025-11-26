import styled from 'styled-components';

// ========================================
// 1️⃣ CARD ESTATÍSTICA (Cards Dashboard)
// ========================================

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

export const StatCard = styled.div`
  background: #ffffff;
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }
`;

export const StatIcon = styled.div<{ bgColor?: string }>`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  margin-bottom: 20px;
  background: ${({ bgColor }) => bgColor || 'linear-gradient(135deg, #6b5cff 0%, #9f5cff 100%)'};
  box-shadow: 0 4px 12px ${({ bgColor }) => 
    bgColor ? `${bgColor}40` : 'rgba(107, 92, 255, 0.25)'};
`;

export const StatValue = styled.div`
  font-size: 36px;
  font-weight: bold;
  color: #1e293b;
  margin-bottom: 8px;
  line-height: 1;
`;

export const StatLabel = styled.div`
  font-size: 15px;
  color: #64748b;
  font-weight: 500;
`;

// ========================================
// 2️⃣ CARD PADRÃO (Cards Simples)
// ========================================

export const Card = styled.div<{ padding?: string }>`
  background: #ffffff;
  padding: ${({ padding }) => padding || '24px'};
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e2e8f0;
`;

export const CardTitle = styled.h3`
  font-size: 20px;
  font-weight: bold;
  color: #1e293b;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const CardContent = styled.div`
  color: #475569;
  font-size: 15px;
  line-height: 1.6;
`;

// ========================================
// 3️⃣ CARD COM AÇÃO (Cards Interativos)
// ========================================

export const ActionCard = styled.div<{ isActive?: boolean }>`
  background: ${({ isActive }) => 
    isActive 
      ? 'linear-gradient(135deg, #6b5cff 0%, #9f5cff 100%)' 
      : '#ffffff'};
  padding: 20px 24px;
  border-radius: 16px;
  border: 2px solid ${({ isActive }) => 
    isActive ? 'transparent' : '#e2e8f0'};
  box-shadow: ${({ isActive }) => 
    isActive 
      ? '0 8px 24px rgba(107, 92, 255, 0.3)' 
      : '0 2px 8px rgba(0, 0, 0, 0.08)'};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ isActive }) => 
      isActive ? 'transparent' : '#6b5cff'};
    box-shadow: ${({ isActive }) => 
      isActive 
        ? '0 12px 32px rgba(107, 92, 255, 0.4)' 
        : '0 4px 16px rgba(107, 92, 255, 0.2)'};
  }
`;

export const ActionCardIcon = styled.div<{ isActive?: boolean }>`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-bottom: 12px;
  background: ${({ isActive }) => 
    isActive 
      ? 'rgba(255, 255, 255, 0.2)' 
      : 'rgba(107, 92, 255, 0.1)'};
`;

export const ActionCardTitle = styled.h4<{ isActive?: boolean }>`
  font-size: 18px;
  font-weight: bold;
  color: ${({ isActive }) => isActive ? '#ffffff' : '#1e293b'};
  margin: 0 0 8px 0;
`;

export const ActionCardDescription = styled.p<{ isActive?: boolean }>`
  font-size: 14px;
  color: ${({ isActive }) => 
    isActive ? 'rgba(255, 255, 255, 0.9)' : '#64748b'};
  margin: 0;
  line-height: 1.5;
`;

// ========================================
// 🎨 UTILITÁRIOS
// ========================================

export const Grid = styled.div<{ columns?: number; gap?: string }>`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({ gap }) => gap || '20px'};
`;

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid #e2e8f0;
  margin: 24px 0;
`;

export const Badge = styled.span<{ variant?: 'success' | 'warning' | 'error' | 'info' }>`
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  
  ${({ variant }) => {
    switch (variant) {
      case 'success':
        return `
          background: #d1fae5;
          color: #065f46;
        `;
      case 'warning':
        return `
          background: #fef3c7;
          color: #92400e;
        `;
      case 'error':
        return `
          background: #fee2e2;
          color: #991b1b;
        `;
      case 'info':
      default:
        return `
          background: #dbeafe;
          color: #1e40af;
        `;
    }
  }}
`;


export const GerenciarPlanosButton = styled.button`
  padding: 12px 24px;
  min-width: 180px;
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
  background-color: #007bff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);



  &:hover {
    background-color: #0056b3;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }
  
  /* Efeito de click */
  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  /* Estado desabilitado */
  &:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
    opacity: 0.6;
    
    &:hover {
      transform: none;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
  }
  
  /* Responsividade para mobile */
  @media (max-width: 768px) {
    width: 100%;
    padding: 14px 20px;
    font-size: 14px;
  }
`;

// ADICIONE ESSES ESTILOS NO FINAL DO SEU style.ts EXISTENTE

// ========================================
// 🎯 EMPTY STATE (Estado Vazio)
// ========================================

export const EmptyStateContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  padding: 40px 20px;
  text-align: center;
`;

export const EmptyStateIcon = styled.div`
  font-size: 80px;
  margin-bottom: 24px;
  animation: bounce 2s infinite;

  @keyframes bounce {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }
`;

export const EmptyStateTitle = styled.h2`
  font-size: 28px;
  font-weight: bold;
  color: #1e293b;
  margin: 0 0 12px 0;
  font-family: 'Poppins', sans-serif;
`;

export const EmptyStateDescription = styled.p`
  font-size: 16px;
  color: #64748b;
  margin: 0 0 32px 0;
  max-width: 500px;
  line-height: 1.6;
`;

// ========================================
// 📋 CONTAINER DOS PLANOS
// ========================================

export const PlansContainer = styled.div`
  width: 100%;
  padding: 20px;
`;

export const PlansHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  flex-wrap: wrap;
  gap: 20px;

  h1 {
    font-size: 32px;
    font-weight: bold;
    color: #1e293b;
    margin: 0;
    font-family: 'Poppins', sans-serif;
  }

  p {
    font-size: 16px;
    color: #64748b;
    margin: 8px 0 0 0;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

// ========================================
// 💳 CARD DO PLANO
// ========================================

export const PlanCard = styled.div`
  background: #ffffff;
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 2px solid #e2e8f0;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    border-color: #007bff;
  }
`;

export const PlanCardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
`;

export const PlanCardTitle = styled.h3`
  font-size: 22px;
  font-weight: bold;
  color: #1e293b;
  margin: 0;
  font-family: 'Poppins', sans-serif;
`;

export const PlanCardBadge = styled.span<{ ativo: boolean }>`
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  background: ${({ ativo }) => ativo ? '#d1fae5' : '#fee2e2'};
  color: ${({ ativo }) => ativo ? '#065f46' : '#991b1b'};
`;

export const PlanCardPrice = styled.div`
  font-size: 36px;
  font-weight: bold;
  color: #007bff;
  margin-bottom: 16px;
  font-family: 'Poppins', sans-serif;

  span {
    font-size: 16px;
    color: #64748b;
    font-weight: normal;
  }
`;

export const PlanCardDescription = styled.p`
  font-size: 15px;
  color: #64748b;
  margin: 0 0 20px 0;
  line-height: 1.6;
  min-height: 48px;
`;

export const PlanCardInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 20px;
  border-top: 1px solid #e2e8f0;

  div {
    font-size: 14px;
    color: #475569;

    strong {
      color: #1e293b;
      font-weight: 600;
    }
  }
`;



