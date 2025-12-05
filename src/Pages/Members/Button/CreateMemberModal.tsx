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
}

interface CreateMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (member: Member) => void;
}

const CreateMemberModal: React.FC<CreateMemberModalProps> = ({ isOpen, onClose, onSave }) => {
  const handleSubmit = (memberData: Member) => {
    onSave(memberData);
    onClose();
  };

  return (
    <>
      <PopupOverlay isOpen={isOpen} onClick={onClose}>
        <PopupContainer size="medium" onClick={(e) => e.stopPropagation()}>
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
            />
          </PopupBody>
        </PopupContainer>
      </PopupOverlay>
    </>
  );
};

export default CreateMemberModal;