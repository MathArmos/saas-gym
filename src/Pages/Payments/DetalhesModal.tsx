import React from 'react';
import {
  PopupOverlay,
  PopupContainer,
  PopupHeader,
  PopupTitle,
  PopupCloseButton,
  PopupBody,
  DetailRow,
  DetailLabel,
  DetailValue,
  Badge
} from '../../uikit';

interface Pagamento {
  id: string;
  idMembro: string;
  idPlano: string;
  valor: string;
  dataVencimento: string;
  dataPagamento: string | null;
  status: string;
  metodoPagamento: string;
}

interface DetalhesModalProps {
  isOpen: boolean;
  pagamento: Pagamento | null;
  nomeMembro: string;
  nomePlano: string;
  onClose: () => void;
}

export const DetalhesModal: React.FC<DetalhesModalProps> = ({
  isOpen,
  pagamento,
  nomeMembro,
  nomePlano,
  onClose
}) => {
  if (!pagamento) return null;

  const formatarValor = (centavos: string) => {
    const valor = parseInt(centavos) / 100;
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const formatarData = (data: string) => {
    return new Date(data).toLocaleDateString('pt-BR');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pago':
        return <Badge $variant="success">Pago</Badge>;
      case 'pendente':
        return <Badge $variant="warning">Pendente</Badge>;
      case 'atrasado':
        return <Badge $variant="error">Atrasado</Badge>;
      case 'cancelado':
        return <Badge $variant="neutral">Cancelado</Badge>;
      default:
        return <Badge $variant="info">{status}</Badge>;
    }
  };

  return (
    <PopupOverlay $isOpen={isOpen} onClick={onClose}>
      <PopupContainer $size="medium" onClick={(e) => e.stopPropagation()}>
        <PopupHeader>
          <PopupTitle>Detalhes do Pagamento</PopupTitle>
          <PopupCloseButton onClick={onClose}>×</PopupCloseButton>
        </PopupHeader>

        <PopupBody>
          <DetailRow>
            <DetailLabel>ID do Pagamento:</DetailLabel>
            <DetailValue>#{pagamento.id}</DetailValue>
          </DetailRow>

          <DetailRow>
            <DetailLabel>Membro:</DetailLabel>
            <DetailValue>{nomeMembro}</DetailValue>
          </DetailRow>

          <DetailRow>
            <DetailLabel>Plano:</DetailLabel>
            <DetailValue>{nomePlano}</DetailValue>
          </DetailRow>

          <DetailRow>
            <DetailLabel>Valor:</DetailLabel>
            <DetailValue>{formatarValor(pagamento.valor)}</DetailValue>
          </DetailRow>

          <DetailRow>
            <DetailLabel>Data de Vencimento:</DetailLabel>
            <DetailValue>{formatarData(pagamento.dataVencimento)}</DetailValue>
          </DetailRow>

          {pagamento.dataPagamento && (
            <DetailRow>
              <DetailLabel>Data de Pagamento:</DetailLabel>
              <DetailValue>{formatarData(pagamento.dataPagamento)}</DetailValue>
            </DetailRow>
          )}

          <DetailRow>
            <DetailLabel>Método de Pagamento:</DetailLabel>
            <DetailValue style={{ textTransform: 'uppercase' }}>
              {pagamento.metodoPagamento}
            </DetailValue>
          </DetailRow>

          <DetailRow>
            <DetailLabel>Status:</DetailLabel>
            <DetailValue>{getStatusBadge(pagamento.status)}</DetailValue>
          </DetailRow>
        </PopupBody>
      </PopupContainer>
    </PopupOverlay>
  );
};
