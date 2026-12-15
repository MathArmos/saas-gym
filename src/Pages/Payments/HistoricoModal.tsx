import React from 'react';
import {
  PopupOverlay,
  PopupContainer,
  PopupHeader,
  PopupTitle,
  PopupCloseButton,
  PopupBody,
  TimelineContainer,
  TimelineItem,
  TimelineDot,
  TimelineContent,
  TimelineTitle,
  TimelineDescription,
  TimelineDate
} from '../../uikit';
import { FiCheck, FiClock, FiX, FiAlertCircle } from 'react-icons/fi';

interface HistoricoItem {
  data: string;
  acao: string;
  usuario: string;
}

interface HistoricoModalProps {
  isOpen: boolean;
  historico: HistoricoItem[];
  nomeMembro: string;
  onClose: () => void;
}

export const HistoricoModal: React.FC<HistoricoModalProps> = ({
  isOpen,
  historico,
  nomeMembro,
  onClose
}) => {
  const formatarDataHora = (data: string) => {
    const date = new Date(data);
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getIconeVariante = (acao: string) => {
    if (acao.toLowerCase().includes('pago') || acao.toLowerCase().includes('confirmado')) {
      return { icon: <FiCheck />, variant: 'success' as const };
    }
    if (acao.toLowerCase().includes('cancelado')) {
      return { icon: <FiX />, variant: 'error' as const };
    }
    if (acao.toLowerCase().includes('atrasado') || acao.toLowerCase().includes('vencido')) {
      return { icon: <FiAlertCircle />, variant: 'warning' as const };
    }
    return { icon: <FiClock />, variant: 'info' as const };
  };

  return (
    <PopupOverlay $isOpen={isOpen} onClick={onClose}>
      <PopupContainer $size="medium" onClick={(e) => e.stopPropagation()}>
        <PopupHeader>
          <PopupTitle>Histórico - {nomeMembro}</PopupTitle>
          <PopupCloseButton onClick={onClose}>×</PopupCloseButton>
        </PopupHeader>

        <PopupBody>
          {historico.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666', fontFamily: 'Poppins, sans-serif' }}>
              Nenhum histórico disponível.
            </div>
          ) : (
            <TimelineContainer>
              {historico.map((item, index) => {
                const { icon, variant } = getIconeVariante(item.acao);
                return (
                  <TimelineItem key={index}>
                    <TimelineDot $variant={variant}>{icon}</TimelineDot>
                    <TimelineContent>
                      <TimelineTitle>{item.acao}</TimelineTitle>
                      <TimelineDescription>Por: {item.usuario}</TimelineDescription>
                      <TimelineDate>{formatarDataHora(item.data)}</TimelineDate>
                    </TimelineContent>
                  </TimelineItem>
                );
              })}
            </TimelineContainer>
          )}
        </PopupBody>
      </PopupContainer>
    </PopupOverlay>
  );
};
