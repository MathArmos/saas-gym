import React, { useState, useEffect } from "react";

import { 
    getMembros, 
    createMembro, 
    getPlanos, 
    updateMembro, 
    deleteMembro 
} from "../../axios";

import { 
    FiEdit2, 
    FiArchive, 
    FiTrash2, 
    FiSearch 

} from 'react-icons/fi';
import { 
    Container, 
    HeaderItem,
    TableHeader, 
    TitlePage,
    DataItem,
    ButtonContainer,
    MainContent,
    ActionsContainer,
    ActionButton,
    SearchContainer,
    SearchInput,
    SearchIcon,
    Button,
    TableRow
} from "../../uikit";
import CreateMemberModal from "./Button/CreateMemberModal";
import EditMemberModal from "./Button/EditMemberModal";
import { ConfirmModal } from "../../Components/Modals/ConfirmModal";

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

    const [membros, setMembros] = useState<any[]>([]);
    const [planos, setPlanos] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);
    const [membroParaExcluir, setMembroParaExcluir] = useState<any>(null);
    const [showConfirmArchive, setShowConfirmArchive] = useState(false);
    const [membroParaArquivar, setMembroParaArquivar] = useState<any>(null);
    
    // Estados para modais
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [membroEditando, setMembroEditando] = useState<Member | null>(null);

    useEffect(() => {
        carregarDados();
    }, []);

    const carregarDados = async () => {
        try {
            
            setLoading(true);
            
            const [dadosMembros, dadosPlanos] = await Promise.all([
                getMembros(),
                getPlanos()            
            ]);

            setMembros(dadosMembros);
            
            setPlanos(dadosPlanos);
        
        } catch (error) {
            console.error('Erro ao carregar dados:', error);
            alert('Erro ao carregar dados!');
        
        } finally {
            setLoading(false);
        }
    };

    const handleAdicionarMembro = async (novoMembro: Member) => {
        try {
            
            const membroSalvo = await createMembro(novoMembro);
            setMembros([...membros, membroSalvo]);            
            alert('Membro cadastrado com sucesso!');
        
        } catch (error) {
            console.error('Erro ao cadastrar membro:', error);
            alert('Erro ao cadastrar membro!');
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
            
            alert('Membro atualizado com sucesso!');
        
        } catch (error) {
            console.error('Erro ao atualizar:', error);
            alert('Erro ao atualizar membro!');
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
                alert('Membro arquivado com sucesso!');
            } catch (error) {
                console.error('Erro ao arquivar', error);
                alert('Erro ao arquivar membro!');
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
                alert('Membro excluido com sucesso');
            } catch (error) {
                console.error('Erro ao excluir:', error);
                alert('Erro ao excluir membro!')
            }
        }
        setShowConfirmDelete(false);
    }

    const getNomePlano = (idPlan: string) => {
        const plano = planos.find((p: any) => p.id === idPlan);
        return plano ? plano.nome : 'Sem plano';
    };

    const membrosFiltrados = membros.filter(membro =>
        membro.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        getNomePlano(membro.idPlan).toLowerCase().includes(searchTerm.toLowerCase()) ||
        membro.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <MainContent>
                <TitlePage>Carregando...</TitlePage>
            </MainContent>
        );
    }

    return(
        <MainContent>
            <TitlePage>Membros</TitlePage>
            
            <Container>
                <SearchContainer>
                    <SearchIcon>
                        <FiSearch />
                    </SearchIcon>
                    <SearchInput
                        type="text"
                        placeholder="Procurar por nome, plano ou status..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </SearchContainer>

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
                    membrosFiltrados.map((membro: any) => (
                        <TableRow key={membro.id}>
                            <DataItem>{membro.name}</DataItem>
                            <DataItem>{getNomePlano(membro.idPlan)}</DataItem>
                            <DataItem>{membro.status}</DataItem>
                            
                            <ActionsContainer className="actions">
                                <ActionButton 
                                    variant="edit" 
                                    onClick={() => handleEditar(membro)}
                                    title="Editar"
                                >
                                    <FiEdit2 />
                                </ActionButton>
                                
                                <ActionButton 
                                    variant="archive" 
                                    onClick={() => handleArquivar(membro)}
                                    title="Arquivar"
                                >
                                    <FiArchive />
                                </ActionButton>
                                
                                <ActionButton 
                                    variant="delete" 
                                    onClick={() => handleExcluir(membro)}
                                    title="Excluir"
                                >
                                    <FiTrash2 />
                                </ActionButton>
                            </ActionsContainer>
                        </TableRow>
                    ))
                )}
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