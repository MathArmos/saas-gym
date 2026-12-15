import React from 'react';
import {
  PopupOverlay,
  PopupContainer,
  PopupHeader,
  PopupTitle,
  PopupCloseButton,
  PopupBody,
  Badge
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

interface Plano {
  id: string;
  nome: string;
  valorCentavos: string;
  intervalo: string;
  ativo?: string;
}

interface EditMemberModalProps {
  isOpen: boolean;
  member: Member | null;
  onClose: () => void;
  onSave: (member: Member) => void;
  planos: Plano[];
}

const EditMemberModal: React.FC<EditMemberModalProps> = ({ isOpen, member, onClose, onSave, planos }) => {
  const handleSubmit = (memberData: Member) => {
    onSave(memberData);
  };

  if (!isOpen || !member) return null;

  return (
    <PopupOverlay $isOpen={isOpen} onClick={onClose}>
      <PopupContainer $size="medium" onClick={(e) => e.stopPropagation()}>
        <PopupHeader>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <PopupTitle>Editar Membro</PopupTitle>
            <Badge $variant="info">EDIT</Badge>
          </div>
          <PopupCloseButton onClick={onClose}>×</PopupCloseButton>
        </PopupHeader>

        <PopupBody>
          <MemberForm
            initialData={member}
            onSubmit={handleSubmit}
            onCancel={onClose}
            submitLabel="Salvar Alterações"
            isEdit={true}
            planos={planos}
          />
        </PopupBody>
      </PopupContainer>
    </PopupOverlay>
  );
};

export default EditMemberModal;