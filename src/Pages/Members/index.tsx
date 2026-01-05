import React, { useState, useEffect } from "react";
import { getMembros, createMembro, updateMembro, deleteMembro } from "../../axios";
import { useData } from "../../hooks/useData";
import { 
    Container, 
    HeaderItem,
    TableHeader, 
    TitlePage,
    DataItem,
    ButtonContainer,
    MainContent,
    Button,
    TableRow
} from "../../uikit";
import CreateMemberModal from "./Button/CreateMemberModal";
import EditMemberModal from "./Button/EditMemberModal";
import { ConfirmModal } from "../../Components/Modals/ConfirmModal";
import { SearchBar, TableActionButtons, SkeletonLoader, Pagination } from "../../Components/Common";
import { getNomePlano } from "../../utils/dataHelpers";
import { showSuccess, showError } from "../../utils/toast";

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

function Members() {
    const { planos } = useData();

    const [membros, setMembros] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);
    const [membroParaExcluir, setMembroParaExcluir] = useState<any>(null);
    const [showConfirmArchive, setShowConfirmArchive] = useState(false);
    const [membroParaArquivar, setMembroParaArquivar] = useState<any>(null);
    
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [membroEditando, setMembroEditando] = useState<Member | null>(null);

    useEffect(() => {
        carregarDados();
    }, []);

    const carregarDados = async () => {
        try {
            setLoading(true);
            const dadosMembros = await getMembros();
            setMembros(dadosMembros);
        } catch (error) {
            console.error('Erro ao carregar dados:', error);
            showError('Erro ao carregar membros!');
        } finally {
            setLoading(false);
        }
    };

    const handleAdicionarMembro = async (novoMembro: Member) => {
        try {
            
            const membroSalvo = await createMembro(novoMembro);
            setMembros([...membros, membroSalvo]);            
            showSuccess('Membro cadastrado com sucesso!');
        
        } catch (error) {
            console.error('Erro ao cadastrar membro:', error);
            showError('Erro ao cadastrar membro!');
        }
    };

    const handleEditar = (membro: any) => {
        setMembroEditando(membro);
        setIsEditModalOpen(true);
    };

    const handleSalvarEdicao = async (membroAtualizado: Member) => {
        try {
            
            await updateMembro(membroAtualizado.id, membroAtualizado);
            await carregarDados();
            
            showSuccess('Membro atualizado com sucesso!');
        
        } catch (error) {
            console.error('Erro ao atualizar:', error);
            showError('Erro ao atualizar membro!');
        }
    };

    const handleArquivar = async (membro: any) => {
        
        setMembroParaArquivar(membro);
        setShowConfirmArchive(true);
    };

    const confirmarArquivamento = async () => {
        if(membroParaArquivar) {
            try {
                await updateMembro(membroParaArquivar.id, {
                    ...membroParaArquivar,
                    status: 'arquivado'
                });
                await carregarDados();
                showSuccess('Membro arquivado com sucesso!');
            } catch (error) {
                console.error('Erro ao arquivar', error);
                showError('Erro ao arquivar membro!');
            }
        }
        setShowConfirmArchive(false);
    } 

    const handleExcluir = async (membro: any) => {
        setMembroParaExcluir(membro);
        setShowConfirmDelete(true);
    };

    const confirmarExclusao = async () => {
        if(membroParaExcluir) {
            try {
                await deleteMembro(membroParaExcluir.id);
                setMembros(membros.filter(m => m.id !== membroParaExcluir.id));
                showSuccess('Membro excluído com sucesso!');
            } catch (error) {
                console.error('Erro ao excluir:', error);
                showError('Erro ao excluir membro!');
            }
        }
        setShowConfirmDelete(false);
    }

    const getNomePlanoLocal = (idPlan: string) => getNomePlano(idPlan, planos);

    const membrosFiltrados = membros.filter(membro =>
        membro.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        getNomePlanoLocal(membro.idPlan).toLowerCase().includes(searchTerm.toLowerCase()) ||
        membro.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(membrosFiltrados.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const membrosPaginados = membrosFiltrados.slice(startIndex, endIndex);

    if (loading) {
        return (
            <MainContent>
                <TitlePage>Membros</TitlePage>
                <Container>
                    <SkeletonLoader height="50px" />
                    <SkeletonLoader rows={8} height="60px" gap="8px" />
                </Container>
            </MainContent>
        );
    }

    return(
        <MainContent>
            <TitlePage>Membros</TitlePage>
            
            <Container>
                <SearchBar
                    value={searchTerm}
                    onChange={setSearchTerm}
                    placeholder="Procurar por nome, plano ou status..."
                />

                <TableHeader>
                    <HeaderItem>Nome</HeaderItem>
                    <HeaderItem>Plano</HeaderItem>
                    <HeaderItem>Status</HeaderItem>
                    <HeaderItem style={{ width: '120px' }}></HeaderItem>
                </TableHeader>

                {membrosFiltrados.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                        {searchTerm ? 'Nenhum resultado encontrado.' : 'Nenhum membro cadastrado ainda.'}
                    </div>
                ) : (
                    membrosPaginados.map((membro: any) => (
                        <TableRow key={membro.id}>
                            <DataItem>{membro.name}</DataItem>
                            <DataItem>{getNomePlanoLocal(membro.idPlan)}</DataItem>
                            <DataItem>{membro.status}</DataItem>
                            
                            <TableActionButtons
                                onEdit={() => handleEditar(membro)}
                                onArchive={() => handleArquivar(membro)}
                                onDelete={() => handleExcluir(membro)}
                            />
                        </TableRow>
                    ))
                )}

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </Container>

            <ButtonContainer>
                <Button onClick={() => setIsCreateModalOpen(true)}>Cadastrar</Button>
            </ButtonContainer>

            <CreateMemberModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSave={handleAdicionarMembro}
            />

            <EditMemberModal
                isOpen={isEditModalOpen}
                member={membroEditando}
                onClose={() => {
                    setIsEditModalOpen(false);
                    setMembroEditando(null);
                }}
                onSave={handleSalvarEdicao}
            />

    <ConfirmModal
      isOpen={showConfirmDelete}
      title="Confirmar Exclusão"
      message={`Tem certeza que deseja excluir ${membroParaExcluir?.name}?`}
      confirmText="Sim, excluir"
      cancelText="Cancelar"
      variant="danger"
      onConfirm={confirmarExclusao}
      onCancel={() => setShowConfirmDelete(false)}
    />

    <ConfirmModal
      isOpen={showConfirmArchive}
      title="Confirmar Arquivamento"
      message={`Tem certeza que deseja arquivar ${membroParaArquivar?.name}?`}
      confirmText="Sim, arquivar"
      cancelText="Cancelar"
      variant="warning"  
      onConfirm={confirmarArquivamento}
      onCancel={() => setShowConfirmArchive(false)}
    />

    </MainContent>
    )
};

export default Members;