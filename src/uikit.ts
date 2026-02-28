import styled from 'styled-components';

// Overlay - fundo escuro atrás do pop-up
export const PopupOverlay = styled.div<{ $isOpen: boolean }>`
  display: ${props => props.$isOpen ? 'flex' : 'none'};
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 1000;
  justify-content: center;
  align-items: center;
  animation: fadeIn 0.3s ease;
  
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

// Container do Pop-up
export const PopupContainer = styled.div<{ $size?: 'small' | 'medium' | 'large' }>`
  background-color: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  position: relative;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideUp 0.3s ease;
  font-family: 'Poppins', sans-serif;

  /* Tamanhos do pop-up */
  width: ${props => {
    switch(props.$size) {
      case 'small': return '400px';
      case 'large': return '800px';
      default: return '600px'; // medium
    }
  }};
  
  @keyframes slideUp {
    from {
      transform: translateY(50px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
  
  /* Responsividade */
  @media (max-width: 768px) {
    width: 90%;
    max-width: 500px;
    padding: 20px;
    max-height: 85vh;
  }
`;

// Cabeçalho do Pop-up
export const PopupHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e0e0e0;
`;

// Título do Pop-up
export const PopupTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  color: #333333;
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

// Botão de fechar (X)
export const PopupCloseButton = styled.button`
  background: transparent;
  border: none;
  font-size: 28px;
  color: #666666;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #f5f5f5;
    color: #333333;
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

// Corpo do Pop-up (conteúdo)
export const PopupBody = styled.div`
  margin-bottom: 24px;
  color: #555555;
  font-size: 16px;
  line-height: 1.6;
`;

// Rodapé do Pop-up (botões de ação)
export const PopupFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #e0e0e0;
  
  @media (max-width: 768px) {
    flex-direction: column-reverse;
    
    button {
      width: 100%;
    }
  }
`;

// Botões do Pop-up
export const PopupButton = styled.button<{ $variant?: 'primary' | 'secondary' | 'danger' | 'warning' }>`
  padding: 10px 24px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 100px;

  /* Variantes de cores */
  ${props => {
    switch(props.$variant) {
      case 'primary':
        return `
          background-color: #007bff;
          color: #ffffff;
          
          &:hover {
            background-color: #0056b3;
          }
        `;
      case 'danger':
        return `
          background-color: #dc3545;
          color: #ffffff;
          
          &:hover {
            background-color: #c82333;
          }
        `;
      case 'warning':
        return `
          background-color: #ffc107;
          color: #212529;

          &:hover {
          background-color: #e0a800;
          }
        `;
      default: // secondary
        return `
          background-color: #f5f5f5;
          color: #333333;
          
          &:hover {
            background-color: #e0e0e0;
          }
        `;
    }
  }}
  
  &:active {
    transform: scale(0.98);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

// Pop-up de confirmação específico
export const ConfirmPopupContent = styled.div`
  text-align: center;
  padding: 20px 0;
`;

export const ConfirmPopupIcon = styled.div<{ $type?: 'warning' | 'danger' | 'info' }>`
  font-size: 48px;
  margin-bottom: 16px;

  ${props => {
    switch(props.$type) {
      case 'warning':
        return 'color: #ffc107;';
      case 'danger':
        return 'color: #dc3545;';
      default:
        return 'color: #007bff;';
    }
  }}
`;

export const ConfirmPopupMessage = styled.p`
  font-size: 16px;
  color: #555555;
  margin: 0 0 24px 0;
  line-height: 1.5;
`;


// ========================================
// 🔘 BOTÕES REUTILIZÁVEIS
// ========================================

export const Button = styled.button<{
  $variant?: 'primary' | 'secondary' | 'danger' | 'success';
  $size?: 'small' | 'medium' | 'large';
  $fullWidth?: boolean;
}>`
  padding: ${({ $size }) => {
    switch($size) {
      case 'small': return '8px 16px';
      case 'large': return '14px 32px';
      default: return '12px 24px'; // medium
    }
  }};

  min-width: ${({ $size }) => {
    switch($size) {
      case 'small': return '120px';
      case 'large': return '200px';
      default: return '180px'; // medium
    }
  }};

  width: ${({ $fullWidth }) => $fullWidth ? '100%' : 'auto'};

  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  background-color: ${({ $variant }) => {
    switch($variant) {
      case 'secondary': return '#6c757d';
      case 'danger': return '#dc3545';
      case 'success': return '#28a745';
      default: return '#007bff'; // primary
    }
  }};

  &:hover {
    background-color: ${({ $variant }) => {
      switch($variant) {
        case 'secondary': return '#5a6268';
        case 'danger': return '#c82333';
        case 'success': return '#218838';
        default: return '#0056b3'; // primary
      }
    }};
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  &:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
    opacity: 0.6;

    &:hover {
      transform: none;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
  }

  @media (max-width: 768px) {
    width: ${({ $fullWidth }) => $fullWidth ? '100%' : 'auto'};
    padding: 14px 20px;
  }
`;


export const MainContent = styled.div`
  background-color: ${({theme}) => theme.background};
  border-radius: 12px;
  padding: 2rem;
  margin: 1.5rem;
  min-height: 85vh;
  box-shadow: ${({ theme }) => theme.shadowSoft};
  display: flex;
  flex-direction: column;
  position: relative;
  color: ${({ theme }) => theme.text}; 
`;


export const Container = styled.div`
  background-color: ${({ theme }) => theme.cardBg};
  border-radius: 8px;
  padding: 24px;
  flex: 1;  
  overflow-y: auto; 
  max-height: calc(85vh - 200px); 
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme }) => theme.border};
`;

export const TitlePage = styled.h1`
  font-size: 32px;
  font-weight: bold;
  color: ${({ theme }) => theme.text};
  margin: 0 0 24px 0;
  font-family: 'Poppins', sans-serif;
`;


export const TableHeader = styled.div<{ $columns?: string }>`
  display: grid;
  grid-template-columns: ${({ $columns }) => $columns || '2fr 1fr 1fr'};
  gap: 20px;
  padding: 16px;
  border-bottom: 2px solid ${({ theme }) => theme.accent};
  position: sticky; 
  top: 0;
  background-color: ${({ theme }) => theme.cardBg};
  z-index: 10;
`;

export const HeaderItem = styled.div`
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  text-align: left;
`;


export const DataItem = styled.div`
  color: ${({ theme }) => theme.text};
  text-align: left;
  opacity: 0.9;
`;


export const ButtonContainer = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 2rem;
`;

// ========================================
// 🎯 AÇÕES NA LINHA (Editar, Arquivar, Excluir)
// ========================================

export const ActionsContainer = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  opacity: 0;
  transition: opacity 0.2s ease;
`;

export const ActionButton = styled.button<{ $variant?: 'edit' | 'archive' | 'delete' }>`
  background: ${({ $variant, theme }) =>
    $variant === 'edit' ? theme.accent : 'transparent'};
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  ${({ $variant, theme }) => $variant === 'edit' ? `
    width: 32px;
    height: 32px;
    border-radius: 50%;
    
    &:hover {
      filter: brightness(1.2);
      transform: scale(1.1);
    }
    
    svg {
      color: #ffffff;
      font-size: 16px;
    }
  ` : `
    padding: 6px;
    
    &:hover {
      transform: scale(1.2);
    }
    
    svg {
      color: ${theme.text};
      opacity: 0.6;
      font-size: 18px;
      
      &:hover {
        opacity: 1;
        color: ${$variant === 'delete' ? '#dc3545' : theme.accent};
      }
    }
  `}
`;

export const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding: 12px 16px;
  background: ${({ theme }) => theme.moduleBg};
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border};
`;

export const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  background: transparent;
  color: ${({ theme }) => theme.text};
  
  &::placeholder {
    color: ${({ theme }) => theme.text};
    opacity: 0.5;
  }
`;

export const SearchIcon = styled.div`
  color: ${({ theme }) => theme.text};
  opacity: 0.6;
  display: flex;
  align-items: center;
  font-size: 18px;
`;


export const Badge = styled.span<{ $variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral' }>`
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;

  ${({ $variant }) => {
    switch ($variant) {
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
      case 'neutral':
        return `
          background: #e5e7eb;
          color: #4b5563;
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

export const ConfirmModalIcon = styled.div<{ $type?: 'danger' | 'warning' | 'info' }>`
  font-size: 48px;
  text-align: center;
  margin-bottom: 16px;

  ${({ $type }) => {
    switch($type) {
      case 'danger':
        return 'color: #dc3545'
      case 'warning':
        return 'color: #ffc108'
      case 'info':
        return 'color: #007bff';
    }
  }}
`;

export const ConfirmModalMessage = styled.p`
  text-align: center;
  font-size: 16px;
  color: #555;
  margin-bottom: 24px;
  line-height: 1.6;
`;

export const darkTheme = {
  name: "dark" as const,
  // Layout & surfaces
  background: "#1A1919",
  outerBg: "#141414",
  sidebarBg: "#0B0B0B",
  moduleBg: "#1E1E1E",
  cardBg: "#222222",
  darkCard: "#000000",
  // Text
  text: "#F5F5F5",
  textSecondary: "#9CA3AF",
  textMuted: "#6B7280",
  textInverse: "#111111",
  // Brand
  accent: "#A78BFA",
  // Borders & shadows
  border: "#2C2C2C",
  shadow: "0px 4px 16px rgba(0, 0, 0, 0.4)",
  shadowSoft: "0px 2px 8px rgba(0, 0, 0, 0.28)",
  // Semantic
  success: "#4ADE80",
  successBg: "#14532D",
  error: "#F87171",
  errorBg: "#7F1D1D",
};

export const lightTheme = {
  name: "light" as const,
  // Layout & surfaces
  background: "#F0EAE0",
  outerBg: "#F0EAE0",
  sidebarBg: "#FAF7F3",
  moduleBg: "#F5F1EB",
  cardBg: "#F8F4EE",
  darkCard: "#111111",
  // Text
  text: "#111111",
  textSecondary: "#6B7280",
  textMuted: "#9CA3AF",
  textInverse: "#FFFFFF",
  // Brand
  accent: "#111111",
  // Borders & shadows
  border: "#E2DAD0",
  shadow: "0px 4px 16px rgba(0,0,0,0.07)",
  shadowSoft: "0px 2px 6px rgba(0,0,0,0.05)",
  // Semantic
  success: "#16A34A",
  successBg: "#DCFCE7",
  error: "#DC2626",
  errorBg: "#FEE2E2",
};

export type Theme = typeof darkTheme | typeof lightTheme;

// ========================================
// 📊 TABELA GENÉRICA
// ========================================

export const TableRow = styled.div<{ $columns?: string }>`
  display: grid;
  grid-template-columns: ${({ $columns }) => $columns || '2fr 1fr 1fr auto'};
  gap: 20px;
  padding: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  align-items: center;
  transition: background 0.2s ease;
  
  &:hover {
    background-color: ${({ theme }) => theme.moduleBg};
    
    .actions {
      opacity: 1;
    }
  }
`;

// ========================================
// 🔽 DROPDOWN MENU
// ========================================

export const DropdownContainer = styled.div`
  position: relative;
  display: inline-block;
`;

export const DropdownButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.2s ease;
  color: ${({ theme }) => theme.text};
  
  
  &:hover {
    background-color: ${({ theme }) => theme.moduleBg};
  }
  
  svg {
    font-size: 20px;
  }
`;

export const DropdownMenu = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  right: 0;
  top: 100%;
  margin-top: 4px;
  background-color: ${({ theme }) => theme.cardBg};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  box-shadow: ${({ theme }) => theme.shadow};
  min-width: 200px;
  z-index: 1000;
  opacity: ${({ $isOpen }) => ($isOpen ? '1' : '0')};
  visibility: ${({ $isOpen }) => ($isOpen ? 'visible' : 'hidden')};
  transform: ${({ $isOpen }) => ($isOpen ? 'translateY(0)' : 'translateY(-10px)')};
  transition: all 0.2s ease;
  font-family: 'Poppins', sans-serif;
`;

export const DropdownItem = styled.button<{ $variant?: 'default' | 'danger' }>`
  width: 100%;
  padding: 12px 16px;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: ${({ $variant, theme }) =>
    $variant === 'danger' ? '#dc3545' : theme.text};
  transition: background 0.2s ease;
  font-family: 'Poppins', sans-serif;
  
  &:first-child {
    border-radius: 8px 8px 0 0;
  }
  
  &:last-child {
    border-radius: 0 0 8px 8px;
  }
  
  &:hover {
    background-color: ${({ theme }) => theme.moduleBg};
  }
  
  svg {
    font-size: 16px;
    opacity: 0.8;
  }
`;

// ========================================
// 🔍 FILTROS
// ========================================

export const FilterBar = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  align-items: center;
`;

export const FilterSelect = styled.select`
  padding: 10px 16px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  background-color: ${({ theme }) => theme.moduleBg};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  cursor: pointer;
  outline: none;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: ${({ theme }) => theme.accent};
  }
  
  &:focus {
    border-color: ${({ theme }) => theme.accent};
  }
`;

// ========================================
// 📅 DETALHES DE PAGAMENTO
// ========================================

export const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  
  &:last-child {
    border-bottom: none;
  }
`;

export const DetailLabel = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  opacity: 0.7;
`;

export const DetailValue = styled.span`
  color: ${({ theme }) => theme.text};
`;

// ========================================
// 📜 TIMELINE (HISTÓRICO)
// ========================================

export const TimelineContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 0;
`;

export const TimelineItem = styled.div`
  display: flex;
  gap: 16px;
  position: relative;
  
  &:not(:last-child)::before {
    content: '';
    position: absolute;
    left: 11px;
    top: 32px;
    width: 2px;
    height: calc(100% + 8px);
    background-color: ${({ theme }) => theme.border};
  }
`;

export const TimelineDot = styled.div<{ $variant?: 'success' | 'warning' | 'error' | 'info' }>`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 4px;

  ${({ $variant }) => {
    switch ($variant) {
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
      default:
        return `
          background: #dbeafe;
          color: #1e40af;
        `;
    }
  }}
`;

export const TimelineContent = styled.div`
  flex: 1;
`;

export const TimelineTitle = styled.div`
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  margin-bottom: 4px;
`;

export const TimelineDescription = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text};
  opacity: 0.7;
`;

export const TimelineDate = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.text};
  opacity: 0.5;
  margin-top: 4px;
`;

// ========================================
// 👤 USER CARD (SIDEBAR)
// ========================================

export const UserCard = styled.div<{ $variant?: 'dark' | 'accent' }>`
  padding: 12px;
  border-radius: 8px;
  margin: 12px 16px;
  font-family: 'Poppins', sans-serif;
  transition: all 0.2s ease;

  ${({ $variant, theme }) => {
    if ($variant === 'accent') {
      return `
        background: linear-gradient(135deg, ${theme.accent}15 0%, ${theme.accent}25 100%);
        border: 1px solid ${theme.accent}40;
      `;
    }
    return `
      background: ${theme.moduleBg};
      border: 1px solid ${theme.border};
    `;
  }}
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadowSoft};
  }
`;

export const UserCardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
`;

export const UserAvatar = styled.div<{ $variant?: 'dark' | 'accent' }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  flex-shrink: 0;

  ${({ $variant, theme }) => {
    if ($variant === 'accent') {
      return `
        background: ${theme.accent};
        color: #ffffff;
      `;
    }
    return `
      background: ${theme.accent}30;
      color: ${theme.accent};
    `;
  }}
`;

export const UserInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

export const UserName = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const UserEmail = styled.div`
  font-size: 11px;
  color: ${({ theme }) => theme.text};
  opacity: 0.6;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

// ========================================
// ✅ VALIDAÇÃO DE FORMULÁRIOS
// ========================================

export const FormField = styled.div`
  margin-top: 16px;
`;

export const FormLabel = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  text-align: left;
  font-size: 14px;
  color: #333;
  font-family: 'Poppins', sans-serif;
`;

export const FormInput = styled.input<{ $hasError?: boolean }>`
  width: 100%;
  padding: 10px;
  border-radius: 6px;
  border: 2px solid ${({ $hasError }) => ($hasError ? '#dc3545' : '#ddd')};
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${({ $hasError }) => ($hasError ? '#dc3545' : '#007bff')};
  }
  
  &:disabled {
    background-color: #f5f5f5;
    color: #999;
    cursor: not-allowed;
  }
`;

export const FormSelect = styled.select<{ $hasError?: boolean }>`
  width: 100%;
  padding: 10px;
  border-radius: 6px;
  border: 2px solid ${({ $hasError }) => ($hasError ? '#dc3545' : '#ddd')};
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  cursor: pointer;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${({ $hasError }) => ($hasError ? '#dc3545' : '#007bff')};
  }
  
  &:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }
`;

export const ErrorMessage = styled.span`
  display: block;
  color: #dc3545;
  font-size: 12px;
  margin-top: 4px;
  font-family: 'Poppins', sans-serif;
`;