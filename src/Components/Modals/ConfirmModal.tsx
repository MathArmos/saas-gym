import React from 'react';
import {
  PopupOverlay,      
  PopupContainer,    
  PopupHeader,       
  PopupTitle,        
  PopupCloseButton,  
  PopupBody,         
  PopupFooter,      
  PopupButton       
} from '../../uikit';

interface ConfirmModalProps {
  isOpen: boolean;           
  title: string;             
  message: string;           
  confirmText?: string;      
  cancelText?: string;       
  variant?: 'primary' | 'secondary' | 'danger' | 'warning'; 
  onConfirm: () => void;     
  onCancel: () => void;      
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  variant = 'info',
  onConfirm,
  onCancel
}) => {
  return (
    <PopupOverlay $isOpen={isOpen} onClick={onCancel}>
      <PopupContainer $size="small" onClick={(e) => e.stopPropagation()}>
        
        {/* CABEÇALHO */}
        <PopupHeader>
          <PopupTitle>{title}</PopupTitle>
          <PopupCloseButton onClick={onCancel}>×</PopupCloseButton>
        </PopupHeader>

        {/* CORPO (MENSAGEM) */}
        <PopupBody>
          <p style={{ 
            textAlign: 'center', 
            fontSize: '16px', 
            color: '#555', 
            marginBottom: '24px',
            lineHeight: '1.6'
          }}>
            {message}
          </p>
        </PopupBody>

        {/* RODAPÉ (BOTÕES) */}
        <PopupFooter>
          <PopupButton $variant="secondary" onClick={onCancel}>
            {cancelText}
          </PopupButton>
          <PopupButton
            $variant={variant === 'danger' ? 'danger' : 'primary'}
            onClick={onConfirm}
          >
            {confirmText}
          </PopupButton>
        </PopupFooter>

      </PopupContainer>
    </PopupOverlay>
  );
};