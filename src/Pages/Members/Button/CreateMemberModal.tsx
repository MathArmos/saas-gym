import React from 'react';
import {
  PopupOverlay,
  PopupContainer,
  PopupHeader,
  PopupTitle,
  PopupCloseButton,
  PopupBody
} from '../../../uikit';
import MemberForm from './MemberForm';

interface CreditCardInfo {
  holderName: string;
  number: string;
  expiryMonth: string;
  expiryYear: string;
  ccv: string;
}

interface Member {
  id: string;
  idTurnstile: string;
  idPlan: string;
  name: string;
  cpf: string;
  cep?: string;
  neighborhood?: string;
  street?: string;
  number?: string;
  dataBirth: string;
  gender: string;
  phone: string;
  email: string;
  registrationDate: string;
  status: string;
  paymentMethod: string;
  creditCard?: CreditCardInfo;
}

interface Plano {
  id: string;
  nome: string;
  valorCentavos: string;
  intervalo: string;
  ativo?: string;
}

interface CreateMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (member: Member) => void;
  planos: Plano[];
}

const CreateMemberModal: React.FC<CreateMemberModalProps> = ({ isOpen, onClose, onSave, planos }) => {
  const handleSubmit = (memberData: Member) => {
    onSave(memberData);
  };

  return (
    <>
      <PopupOverlay $isOpen={isOpen} onClick={onClose}>
        <PopupContainer $size="medium" onClick={(e) => e.stopPropagation()}>
          <PopupHeader>
            <PopupTitle>Cadastrar Membro</PopupTitle>
            <PopupCloseButton onClick={onClose}>×</PopupCloseButton>
          </PopupHeader>

          <PopupBody>
            <MemberForm
              onSubmit={handleSubmit}
              onCancel={onClose}
              submitLabel="Cadastrar"
              isEdit={false}
              planos={planos}
            />
          </PopupBody>
        </PopupContainer>
      </PopupOverlay>
    </>
  );
};

export default CreateMemberModal;