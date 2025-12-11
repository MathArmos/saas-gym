import styled from 'styled-components';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'sidebar';
  isActive?: boolean;
  fullWidth?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export const StyledButton = styled.button<ButtonProps>`
  display: flex;
  align-items: center;
  justify-content: ${({ variant }) => 
    variant === 'sidebar' ? 'flex-start' : 'center'};
  gap: 12px;
  
  /* Padding baseado no tamanho */
  padding: ${({ size, variant }) => {
    if (variant === 'sidebar') return '14px 24px';
    if (size === 'small') return '8px 16px';
    if (size === 'large') return '14px 32px';
    return '12px 24px';
  }};
  
  width: ${({ fullWidth }) => fullWidth ? '100%' : 'auto'};
  
  /* Background baseado na variante e estado */
  background: ${({ variant, isActive, theme }) => {
    // Sidebar ativo
    if (variant === 'sidebar' && isActive) {
      return theme.name === 'dark'
        ? 'linear-gradient(90deg, #6b5cff, #9f5cff, #ff7ee5)'
        : 'linear-gradient(90deg, #8B5CF6, #A78BFA, #C084FC)';
    }
    
    // Outros botões
    if (variant === 'primary') return theme.accent;
    if (variant === 'danger') return '#dc3545';
    if (variant === 'secondary') return theme.moduleBg;
    
    return 'transparent';
  }};
  
  /* Sombra para sidebar ativo */
  box-shadow: ${({ variant, isActive, theme }) => 
    variant === 'sidebar' && isActive
      ? theme.name === 'dark'
        ? '0 0 12px rgba(109, 89, 255, 0.4)'
        : '0 0 12px rgba(139, 92, 246, 0.3)'
      : 'none'
  };
  
  color: ${({ variant, isActive, theme }) => {
    if (variant === 'sidebar') {
      return isActive ? '#FFFFFF' : theme.text;
    }
    if (variant === 'primary' || variant === 'danger') return '#FFFFFF';
    return theme.text;
  }};
  
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: ${({ size }) => {
    if (size === 'small') return '14px';
    if (size === 'large') return '18px';
    return '16px';
  }};
  font-weight: ${({ variant }) => 
    variant === 'sidebar' ? '500' : '600'};
  font-family: ${({ variant }) => 
    variant === 'sidebar' 
      ? "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      : 'inherit'};
  text-align: left;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ variant, isActive, theme }) => {
      // Sidebar ativo mantém o gradiente
      if (variant === 'sidebar' && isActive) {
        return theme.name === 'dark'
          ? 'linear-gradient(90deg, #6b5cff, #9f5cff, #ff7ee5)'
          : 'linear-gradient(90deg, #8B5CF6, #A78BFA, #C084FC)';
      }
      
      // Sidebar inativo fica cinza
      if (variant === 'sidebar') {
        return theme.moduleBg;
      }
      
      // Outros botões
      if (variant === 'primary') return theme.name === 'dark' ? '#8B5CF6' : '#7C3AED';
      if (variant === 'danger') return '#c82333';
      if (variant === 'secondary') return theme.border;
      
      return theme.moduleBg;
    }};
    
    transform: ${({ variant }) => 
      variant === 'sidebar' ? 'translateX(4px)' : 'translateY(-2px)'};
    
    box-shadow: ${({ variant, isActive }) => 
      variant !== 'sidebar' || !isActive 
        ? '0 4px 8px rgba(0, 0, 0, 0.15)' 
        : 'inherit'};
  }

  &:active {
    transform: ${({ variant }) => 
      variant === 'sidebar' 
        ? 'translateX(4px) scale(0.98)' 
        : 'translateY(0) scale(0.98)'};
  }
  
  &:disabled {
    background-color: ${({ theme }) => theme.border};
    cursor: not-allowed;
    opacity: 0.6;
    
    &:hover {
      transform: none;
      box-shadow: none;
    }
  }

  /* Ícone */
  .button-icon {
    font-size: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  /* Label */
  .button-label {
    font-weight: inherit;
    font-size: inherit;
    flex: 1;
  }
`;