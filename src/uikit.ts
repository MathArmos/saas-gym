import React from 'react';
import styled from 'styled-components';

// Overlay - fundo escuro atrás do pop-up
export const PopupOverlay = styled.div<{ isOpen: boolean }>`
  display: ${props => props.isOpen ? 'flex' : 'none'};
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
export const PopupContainer = styled.div<{ size?: 'small' | 'medium' | 'large' }>`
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
    switch(props.size) {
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
export const PopupButton = styled.button<{ variant?: 'primary' | 'secondary' | 'danger' }>`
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
    switch(props.variant) {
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

export const ConfirmPopupIcon = styled.div<{ type?: 'warning' | 'danger' | 'info' }>`
  font-size: 48px;
  margin-bottom: 16px;
  
  ${props => {
    switch(props.type) {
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
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
}>`
  padding: ${({ size }) => {
    switch(size) {
      case 'small': return '8px 16px';
      case 'large': return '14px 32px';
      default: return '12px 24px'; // medium
    }
  }};
  
  min-width: ${({ size }) => {
    switch(size) {
      case 'small': return '120px';
      case 'large': return '200px';
      default: return '180px'; // medium
    }
  }};
  
  width: ${({ fullWidth }) => fullWidth ? '100%' : 'auto'};
  
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  
  background-color: ${({ variant }) => {
    switch(variant) {
      case 'secondary': return '#6c757d';
      case 'danger': return '#dc3545';
      case 'success': return '#28a745';
      default: return '#007bff'; // primary
    }
  }};

  &:hover {
    background-color: ${({ variant }) => {
      switch(variant) {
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
    width: ${({ fullWidth }) => fullWidth ? '100%' : 'auto'};
    padding: 14px 20px;
  }
`;


export const MainContent = styled.div`
  background-color: #F8F9FC;
  border-radius: 12px;
  padding: 2rem;
  margin: 1.5rem;
  min-height: 85vh;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  position: relative; 
`;


export const Container = styled.div`
  background-color: #F8F9FC;
  border-radius: 8px;
  padding: 24px;
  flex: 1; // 
  overflow-y: auto; 
  max-height: calc(85vh - 200px); 
  margin-bottom: 80px;  
`;

export const TitlePage = styled.h1`
  font-size: 32px;
  font-weight: bold;
  color: #1e293b;
  margin: 0 0 24px 0;
  font-family: 'Poppins', sans-serif;
`;


export const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 20px;
  padding: 16px;
  border-bottom: 2px solid #3b82f6;
  position: sticky; 
  top: 0;
  background-color: #ffffff;
  z-index: 10;
`;

export const HeaderItem = styled.div`
  font-weight: 600;
  color: #333;
  text-align: left;
`;


export const DataItem = styled.div`
  color: #666;
  text-align: left;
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

export const ActionButton = styled.button<{ variant?: 'edit' | 'archive' | 'delete' }>`
  background: ${({ variant }) => variant === 'edit' ? '#007bff' : 'transparent'};
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  ${({ variant }) => variant === 'edit' ? `
    width: 32px;
    height: 32px;
    border-radius: 50%;
    
    &:hover {
      background: #0056b3;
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
      color: #6c757d;
      font-size: 18px;
      
      &:hover {
        color: ${variant === 'delete' ? '#dc3545' : '#495057'};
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
  background: #ffffff;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
`;

export const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  color: #333;
  
  &::placeholder {
    color: #999;
  }
`;

export const SearchIcon = styled.div`
  color: #999;
  display: flex;
  align-items: center;
  font-size: 18px;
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

export const ConfirmModalIcon = styled.div<{ type?:'danger' | 'warning' | 'info'}>`
  font-size: 48px;
  text-align: center;
  margin-bottom: 16px;

  ${({ type }) => {
    switch(type) {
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