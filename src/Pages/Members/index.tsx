import React, { useState, useEffect } from "react";
import { isAxiosError } from "axios";
import { getMembros, createMembro, updateMembro, deleteMembro } from "../../axios";
import type { CreditCardData } from "../../axios";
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
    TableRow,
    Badge
} from "../../uikit";
import CreateMemberModal from "./Button/CreateMemberModal";
import EditMemberModal from "./Button/EditMemberModal";
import { ConfirmModal } from "../../Components/Modals/ConfirmModal";
import { SearchBar, TableActionButtons, SkeletonLoader, Pagination } from "../../Components/Common";
import { getNomePlano } from "../../utils/dataHelpers";
import { showSuccess, showError } from "../../utils/toast";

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

function Members() {
    const { planos } = useData();

    const [membros, setMembros] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);
    const [membroParaExcluir, setMembroParaExcluir] = useState<Member | null>(null);
    const [showConfirmArchive, setShowConfirmArchive] = useState(false);
    const [membroParaArquivar, setMembroParaArquivar] = useState<Member | null>(null);
    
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
            setLoading(true);

            // Se for cartão de crédito, extrai os dados do cartão
            let creditCard: CreditCardData | undefined;
            if (novoMembro.paymentMethod === 'cartao' && novoMembro.creditCard) {
                creditCard = {
                    holderName: novoMembro.creditCard.holderName,
                    number: novoMembro.creditCard.number,
                    expiryMonth: novoMembro.creditCard.expiryMonth,
                    expiryYear: novoMembro.creditCard.expiryYear,
                    ccv: novoMembro.creditCard.ccv,
                };
            }

            await createMembro(novoMembro, creditCard);
            await carregarDados(); // Recarrega dados do servidor
            setIsCreateModalOpen(false);
            showSuccess('Membro cadastrado com sucesso!');

        } catch (error: unknown) {
            console.error('Erro ao cadastrar membro:', error);
            const errorMessage = isAxiosError(error) ? error.response?.data?.error ?? error.response?.data?.message ?? 'Erro ao cadastrar membro!' : 'Erro ao cadastrar membro!';
            showError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleEditar = (membro: Member) => {
        setMembroEditando(membro);
        setIsEditModalOpen(true);
    };

    const handleSalvarEdicao = async (membroAtualizado: Member) => {
        try {
            setLoading(true);
            await updateMembro(membroAtualizado.id, membroAtualizado);
            await carregarDados();
            setIsEditModalOpen(false);
            setMembroEditando(null);
            showSuccess('Membro atualizado com sucesso!');

        } catch (error: unknown) {
            console.error('Erro ao atualizar:', error);
            const errorMessage = isAxiosError(error) ? error.response?.data?.message || 'Erro ao atualizar membro!' : 'Erro ao atualizar membro!';
            showError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleArquivar = async (membro: Member) => {
        
        setMembroParaArquivar(membro);
        setShowConfirmArchive(true);
    };

    const confirmarArquivamento = async () => {
        if(membroParaArquivar) {
            try {
                await updateMembro(membroParaArquivar.id, membroParaArquivar);
                await carregarDados();
                showSuccess('Membro arquivado com sucesso!');
            } catch (error) {
                console.error('Erro ao arquivar', error);
                showError('Erro ao arquivar membro!');
            }
        }
        setShowConfirmArchive(false);
    } 

    const handleExcluir = async (membro: Member) => {
        setMembroParaExcluir(membro);
        setShowConfirmDelete(true);
    };

    const confirmarExclusao = async () => {
        if(membroParaExcluir) {
            try {
                setLoading(true);
                await deleteMembro(membroParaExcluir.id);
                await carregarDados(); // Recarrega dados do servidor
                showSuccess('Membro cancelado com sucesso!');
            } catch (error: unknown) {
                console.error('Erro ao cancelar:', error);
                const errorMessage = isAxiosError(error) ? error.response?.data?.message || 'Erro ao cancelar membro!' : 'Erro ao cancelar membro!';
                showError(errorMessage);
            } finally {
                setLoading(false);
            }
        }
        setShowConfirmDelete(false);
        setMembroParaExcluir(null);
    }

    const getNomePlanoLocal = (idPlan: string) => getNomePlano(idPlan, planos);

    // Mapeia status para variante do Badge
    const getStatusBadgeVariant = (status: string): 'success' | 'warning' | 'error' | 'info' | 'neutral' => {
        const statusMap: Record<string, 'success' | 'warning' | 'error' | 'info' | 'neutral'> = {
            'ativo': 'success',
            'pendente': 'warning',
            'inativo': 'neutral',
            'inadimplente': 'error',
            'arquivado': 'neutral'
        };
        return statusMap[status?.toLowerCase()] || 'info';
    };

    // Traduz status para exibição
    const formatStatus = (status: string): string => {
        const statusMap: Record<string, string> = {
            'ativo': 'Ativo',
            'pendente': 'Pendente',
            'inativo': 'Inativo',
            'inadimplente': 'Inadimplente',
            'arquivado': 'Arquivado'
        };
        return statusMap[status?.toLowerCase()] || status;
    };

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
                    membrosPaginados.map((membro) => (
                        <TableRow key={membro.id}>
                            <DataItem>{membro.name}</DataItem>
                            <DataItem>{getNomePlanoLocal(membro.idPlan)}</DataItem>
                            <DataItem>
                                <Badge $variant={getStatusBadgeVariant(membro.status)}>
                                    {formatStatus(membro.status)}
                                </Badge>
                            </DataItem>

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
                planos={planos}
            />

            <EditMemberModal
                isOpen={isEditModalOpen}
                member={membroEditando}
                onClose={() => {
                    setIsEditModalOpen(false);
                    setMembroEditando(null);
                }}
                onSave={handleSalvarEdicao}
                planos={planos}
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