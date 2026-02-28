import React, { useState, useEffect, useRef } from "react";
import { 
    MainContent, 
    TitlePage,
    Container,
    TableHeader,
    HeaderItem,
    TableRow,
    DataItem,
    SearchContainer,
    SearchInput,
    SearchIcon,
    FilterBar,
    FilterSelect,
    Badge,
    DropdownContainer,
    DropdownButton,
    DropdownMenu,
    DropdownItem
} from "../../uikit";
import { 
    FiSearch, 
    FiMoreVertical,
    FiSend,
    FiX,
    FiCheck,
    FiEye,
    FiClock
} from 'react-icons/fi';
import { getPagamentos, updatePagamento } from "../../axios";
import { useData } from "../../hooks/useData";
import { DetalhesModal } from "./DetalhesModal";
import { HistoricoModal } from "./HistoricoModal";
import { ConfirmModal } from "../../Components/Modals/ConfirmModal";
import { showSuccess, showError } from "../../utils/toast";
import { SkeletonLoader, Pagination } from "../../Components/Common";

interface Pagamento {
    id: string;
    idMembro: string;
    idPlano: string;
    valor: string;
    dataVencimento: string;
    dataPagamento: string | null;
    status: string;
    metodoPagamento: string;
    historico: Array<{
        data: string;
        acao: string;
        usuario: string;
    }>;
}

function Payments() {
    const { planos, membros } = useData();
    
    const [pagamentos, setPagamentos] = useState<Pagamento[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filtroStatus, setFiltroStatus] = useState('todos');
    const [filtroPlano, setFiltroPlano] = useState('todos');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    
    const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    
    const [showDetalhes, setShowDetalhes] = useState(false);
    const [showHistorico, setShowHistorico] = useState(false);
    const [pagamentoSelecionado, setPagamentoSelecionado] = useState<Pagamento | null>(null);
    
    const [showConfirmPago, setShowConfirmPago] = useState(false);
    const [showConfirmCancelar, setShowConfirmCancelar] = useState(false);
    const [showConfirmReenviar, setShowConfirmReenviar] = useState(false);

    useEffect(() => {
        carregarDados();
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpenDropdownId(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const carregarDados = async () => {
        try {
            setLoading(true);
            const dadosPagamentos = await getPagamentos();
            setPagamentos(dadosPagamentos);
        } catch (error) {
            console.error('Erro ao carregar dados:', error);
            showError('Erro ao carregar pagamentos!');
        } finally {
            setLoading(false);
        }
    };

    const getNomeMembro = (idMembro: string) => {
        const membro = membros.find(m => m.id === idMembro);
        return membro ? membro.name : 'Desconhecido';
    };

    const getNomePlano = (idPlano: string) => {
        const plano = planos.find(p => p.id === idPlano);
        return plano ? plano.nome : 'Sem plano';
    };

    const formatarValor = (centavos: string) => {
        const valor = parseInt(centavos) / 100;
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    };

    const formatarData = (data: string) => {
        return new Date(data).toLocaleDateString('pt-BR');
    };

    const calcularDiasAtraso = (dataVencimento: string) => {
        const hoje = new Date();
        const vencimento = new Date(dataVencimento);
        const diff = Math.floor((hoje.getTime() - vencimento.getTime()) / (1000 * 60 * 60 * 24));
        return diff;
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

    const getVencimentoInfo = (dataVencimento: string, status: string) => {
        if (status === 'pago' || status === 'cancelado') {
            return formatarData(dataVencimento);
        }
        
        const dias = calcularDiasAtraso(dataVencimento);
        if (dias > 0) {
            return (
                <span>
                    {formatarData(dataVencimento)}
                    <Badge $variant="error" style={{ marginLeft: '8px' }}>
                        {dias} dia{dias > 1 ? 's' : ''} atrasado
                    </Badge>
                </span>
            );
        } else if (dias === 0) {
            return (
                <span>
                    {formatarData(dataVencimento)}
                    <Badge $variant="warning" style={{ marginLeft: '8px' }}>Vence hoje</Badge>
                </span>
            );
        }
        return formatarData(dataVencimento);
    };

    const handleMarcarPago = async () => {
        if (!pagamentoSelecionado) return;
        try {
            const agora = new Date().toISOString();
            await updatePagamento(pagamentoSelecionado.id, {
                ...pagamentoSelecionado,
                status: 'pago',
                dataPagamento: agora,
                historico: [
                    ...pagamentoSelecionado.historico,
                    {
                        data: agora,
                        acao: 'Pagamento confirmado manualmente',
                        usuario: 'Admin'
                    }
                ]
            });
            await carregarDados();
            showSuccess('Pagamento marcado como pago!');
        } catch (error) {
            console.error('Erro:', error);
            showError('Erro ao marcar como pago!');
        }
        setShowConfirmPago(false);
    };

    const handleCancelar = async () => {
        if (!pagamentoSelecionado) return;
        try {
            const agora = new Date().toISOString();
            await updatePagamento(pagamentoSelecionado.id, {
                ...pagamentoSelecionado,
                status: 'cancelado',
                historico: [
                    ...pagamentoSelecionado.historico,
                    {
                        data: agora,
                        acao: 'Cobrança cancelada',
                        usuario: 'Admin'
                    }
                ]
            });
            await carregarDados();
            showSuccess('Cobrança cancelada!');
        } catch (error) {
            console.error('Erro:', error);
            showError('Erro ao cancelar cobrança!');
        }
        setShowConfirmCancelar(false);
    };

    const handleReenviar = async () => {
        if (!pagamentoSelecionado) return;
        try {
            const agora = new Date().toISOString();
            await updatePagamento(pagamentoSelecionado.id, {
                ...pagamentoSelecionado,
                historico: [
                    ...pagamentoSelecionado.historico,
                    {
                        data: agora,
                        acao: 'Cobrança reenviada',
                        usuario: 'Admin'
                    }
                ]
            });
            await carregarDados();
            showSuccess('Cobrança reenviada com sucesso!');
        } catch (error) {
            console.error('Erro:', error);
            showError('Erro ao reenviar cobrança!');
        }
        setShowConfirmReenviar(false);
    };

    const pagamentosFiltrados = pagamentos.filter(pagamento => {
        const nomeMembro = getNomeMembro(pagamento.idMembro).toLowerCase();
        const nomePlano = getNomePlano(pagamento.idPlano).toLowerCase();
        const matchSearch = nomeMembro.includes(searchTerm.toLowerCase()) || 
                           nomePlano.includes(searchTerm.toLowerCase());
        
        const matchStatus = filtroStatus === 'todos' || pagamento.status === filtroStatus;
        const matchPlano = filtroPlano === 'todos' || pagamento.idPlano === filtroPlano;
        
        return matchSearch && matchStatus && matchPlano;
    });

    const totalPages = Math.ceil(pagamentosFiltrados.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pagamentosPaginados = pagamentosFiltrados.slice(startIndex, endIndex);

    if (loading) {
        return (
            <MainContent>
                <TitlePage>Pagamentos</TitlePage>
                <Container>
                    <SkeletonLoader height="50px" />
                    <SkeletonLoader height="40px" />
                    <SkeletonLoader rows={8} height="60px" gap="8px" />
                </Container>
            </MainContent>
        );
    }

    return (
        <MainContent>
            <TitlePage>Pagamentos</TitlePage>

            <Container>
                <SearchContainer>
                    <SearchIcon>
                        <FiSearch />
                    </SearchIcon>
                    <SearchInput
                        type="text"
                        placeholder="Procurar por membro ou plano..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </SearchContainer>

                <FilterBar>
                    <FilterSelect value={filtroStatus} onChange={(e) => setFiltroStatus(e.target.value)}>
                        <option value="todos">Todos os Status</option>
                        <option value="pendente">Pendente</option>
                        <option value="pago">Pago</option>
                        <option value="atrasado">Atrasado</option>
                        <option value="cancelado">Cancelado</option>
                    </FilterSelect>

                    <FilterSelect value={filtroPlano} onChange={(e) => setFiltroPlano(e.target.value)}>
                        <option value="todos">Todos os Planos</option>
                        {planos.map(plano => (
                            <option key={plano.id} value={plano.id}>{plano.nome}</option>
                        ))}
                    </FilterSelect>
                </FilterBar>

                <TableHeader $columns="2fr 1.5fr 1fr 1.5fr 1fr auto">
                    <HeaderItem>Membro</HeaderItem>
                    <HeaderItem>Plano</HeaderItem>
                    <HeaderItem>Valor</HeaderItem>
                    <HeaderItem>Vencimento</HeaderItem>
                    <HeaderItem>Status</HeaderItem>
                    <HeaderItem></HeaderItem>
                </TableHeader>

                {pagamentosFiltrados.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px', color: '#666', fontFamily: 'Poppins, sans-serif' }}>
                        {searchTerm || filtroStatus !== 'todos' || filtroPlano !== 'todos' 
                            ? 'Nenhum resultado encontrado.' 
                            : 'Nenhum pagamento cadastrado ainda.'}
                    </div>
                ) : (
                    pagamentosPaginados.map((pagamento) => (
                        <TableRow key={pagamento.id} $columns="2fr 1.5fr 1fr 1.5fr 1fr auto">
                            <DataItem>{getNomeMembro(pagamento.idMembro)}</DataItem>
                            <DataItem>{getNomePlano(pagamento.idPlano)}</DataItem>
                            <DataItem>{formatarValor(pagamento.valor)}</DataItem>
                            <DataItem>{getVencimentoInfo(pagamento.dataVencimento, pagamento.status)}</DataItem>
                            <DataItem>{getStatusBadge(pagamento.status)}</DataItem>
                            
                            <DropdownContainer ref={openDropdownId === pagamento.id ? dropdownRef : null}>
                                <DropdownButton onClick={() => setOpenDropdownId(openDropdownId === pagamento.id ? null : pagamento.id)}>
                                    <FiMoreVertical />
                                </DropdownButton>
                                <DropdownMenu $isOpen={openDropdownId === pagamento.id}>
                                    {(pagamento.status === 'pendente' || pagamento.status === 'atrasado') && (
                                        <>
                                            <DropdownItem onClick={() => {
                                                setPagamentoSelecionado(pagamento);
                                                setShowConfirmPago(true);
                                                setOpenDropdownId(null);
                                            }}>
                                                <FiCheck /> Marcar como Pago
                                            </DropdownItem>
                                            <DropdownItem onClick={() => {
                                                setPagamentoSelecionado(pagamento);
                                                setShowConfirmReenviar(true);
                                                setOpenDropdownId(null);
                                            }}>
                                                <FiSend /> Reenviar Cobrança
                                            </DropdownItem>
                                        </>
                                    )}
                                    <DropdownItem onClick={() => {
                                        setPagamentoSelecionado(pagamento);
                                        setShowDetalhes(true);
                                        setOpenDropdownId(null);
                                    }}>
                                        <FiEye /> Ver Detalhes
                                    </DropdownItem>
                                    <DropdownItem onClick={() => {
                                        setPagamentoSelecionado(pagamento);
                                        setShowHistorico(true);
                                        setOpenDropdownId(null);
                                    }}>
                                        <FiClock /> Ver Histórico
                                    </DropdownItem>
                                    {pagamento.status !== 'cancelado' && (
                                        <DropdownItem $variant="danger" onClick={() => {
                                            setPagamentoSelecionado(pagamento);
                                            setShowConfirmCancelar(true);
                                            setOpenDropdownId(null);
                                        }}>
                                            <FiX /> Cancelar Cobrança
                                        </DropdownItem>
                                    )}
                                </DropdownMenu>
                            </DropdownContainer>
                        </TableRow>
                    ))
                )}

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </Container>

            <DetalhesModal
                isOpen={showDetalhes}
                pagamento={pagamentoSelecionado}
                nomeMembro={pagamentoSelecionado ? getNomeMembro(pagamentoSelecionado.idMembro) : ''}
                nomePlano={pagamentoSelecionado ? getNomePlano(pagamentoSelecionado.idPlano) : ''}
                onClose={() => setShowDetalhes(false)}
            />

            <HistoricoModal
                isOpen={showHistorico}
                historico={pagamentoSelecionado?.historico || []}
                nomeMembro={pagamentoSelecionado ? getNomeMembro(pagamentoSelecionado.idMembro) : ''}
                onClose={() => setShowHistorico(false)}
            />

            <ConfirmModal
                isOpen={showConfirmPago}
                title="Confirmar Pagamento"
                message="Tem certeza que deseja marcar este pagamento como pago?"
                confirmText="Sim, marcar como pago"
                cancelText="Cancelar"
                variant="primary"
                onConfirm={handleMarcarPago}
                onCancel={() => setShowConfirmPago(false)}
            />

            <ConfirmModal
                isOpen={showConfirmCancelar}
                title="Cancelar Cobrança"
                message="Tem certeza que deseja cancelar esta cobrança? Esta ação não pode ser desfeita."
                confirmText="Sim, cancelar"
                cancelText="Voltar"
                variant="danger"
                onConfirm={handleCancelar}
                onCancel={() => setShowConfirmCancelar(false)}
            />

            <ConfirmModal
                isOpen={showConfirmReenviar}
                title="Reenviar Cobrança"
                message="Deseja reenviar a cobrança para o membro?"
                confirmText="Sim, reenviar"
                cancelText="Cancelar"
                variant="primary"
                onConfirm={handleReenviar}
                onCancel={() => setShowConfirmReenviar(false)}
            />
        </MainContent>
    );
}

export default Payments;