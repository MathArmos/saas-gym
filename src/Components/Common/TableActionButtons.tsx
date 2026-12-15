import React from 'react';
import { FiEdit2, FiArchive, FiTrash2 } from 'react-icons/fi';
import { ActionsContainer, ActionButton } from '../../uikit';

interface TableActionButtonsProps {
  onEdit?: () => void;
  onArchive?: () => void;
  onDelete?: () => void;
  showEdit?: boolean;
  showArchive?: boolean;
  showDelete?: boolean;
}

export const TableActionButtons: React.FC<TableActionButtonsProps> = ({
  onEdit,
  onArchive,
  onDelete,
  showEdit = true,
  showArchive = true,
  showDelete = true,
}) => {
  return (
    <ActionsContainer className="actions">
      {showEdit && onEdit && (
        <ActionButton 
          $variant="edit" 
          onClick={onEdit}
          title="Editar"
        >
          <FiEdit2 />
        </ActionButton>
      )}
      
      {showArchive && onArchive && (
        <ActionButton 
          $variant="archive" 
          onClick={onArchive}
          title="Arquivar"
        >
          <FiArchive />
        </ActionButton>
      )}
      
      {showDelete && onDelete && (
        <ActionButton 
          $variant="delete" 
          onClick={onDelete}
          title="Excluir"
        >
          <FiTrash2 />
        </ActionButton>
      )}
    </ActionsContainer>
  );
};
