import { useState } from 'react';

interface UseCrudOperationsProps<T> {
  loadData: () => Promise<void>;
  createFn: (item: T) => Promise<unknown>;
  updateFn: (id: string, item: T) => Promise<unknown>;
  deleteFn: (id: string) => Promise<unknown>;
}

export function useCrudOperations<T extends { id: string }>({
  loadData,
  createFn,
  updateFn,
  deleteFn
}: UseCrudOperationsProps<T>) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [showConfirmArchive, setShowConfirmArchive] = useState(false);
  const [itemEditando, setItemEditando] = useState<T | null>(null);
  const [itemParaExcluir, setItemParaExcluir] = useState<T | null>(null);
  const [itemParaArquivar, setItemParaArquivar] = useState<T | null>(null);

  const handleCreate = async (item: T) => {
    try {
      await createFn(item);
      await loadData();
      setIsCreateModalOpen(false);
      alert('Cadastrado com sucesso!');
    } catch (error) {
      console.error('Erro ao criar:', error);
      alert('Erro ao cadastrar!');
    }
  };

  const handleEdit = (item: T) => {
    setItemEditando(item);
    setIsEditModalOpen(true);
  };

  const handleUpdate = async (item: T) => {
    try {
      await updateFn(item.id, item);
      await loadData();
      setIsEditModalOpen(false);
      setItemEditando(null);
      alert('Atualizado com sucesso!');
    } catch (error) {
      console.error('Erro ao atualizar:', error);
      alert('Erro ao atualizar!');
    }
  };

  const handleDelete = (item: T) => {
    setItemParaExcluir(item);
    setShowConfirmDelete(true);
  };

  const confirmDelete = async () => {
    if (!itemParaExcluir) return;
    try {
      await deleteFn(itemParaExcluir.id);
      await loadData();
      alert('Excluído com sucesso!');
    } catch (error) {
      console.error('Erro ao excluir:', error);
      alert('Erro ao excluir!');
    }
    setShowConfirmDelete(false);
    setItemParaExcluir(null);
  };

  const handleArchive = (item: T) => {
    setItemParaArquivar(item);
    setShowConfirmArchive(true);
  };

  const confirmArchive = async () => {
    if (!itemParaArquivar) return;
    try {
      await updateFn(itemParaArquivar.id, {
        ...itemParaArquivar,
        status: 'arquivado'
      } as T);
      await loadData();
      alert('Arquivado com sucesso!');
    } catch (error) {
      console.error('Erro ao arquivar:', error);
      alert('Erro ao arquivar!');
    }
    setShowConfirmArchive(false);
    setItemParaArquivar(null);
  };

  return {
    isCreateModalOpen,
    setIsCreateModalOpen,
    isEditModalOpen,
    setIsEditModalOpen,
    showConfirmDelete,
    setShowConfirmDelete,
    showConfirmArchive,
    setShowConfirmArchive,
    itemEditando,
    setItemEditando,
    itemParaExcluir,
    itemParaArquivar,
    handleCreate,
    handleEdit,
    handleUpdate,
    handleDelete,
    confirmDelete,
    handleArchive,
    confirmArchive,
  };
}
