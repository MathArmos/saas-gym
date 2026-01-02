import React, { useState, useEffect } from "react";
import { getTreinadores, createTreinador, updateTreinador, deleteTreinador } from "../../axios";
import { FiEdit2, FiArchive, FiTrash2, FiSearch } from 'react-icons/fi';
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
    TableRow,
    PopupOverlay,
    PopupContainer,
    PopupHeader,
    PopupBody,
    PopupFooter,
    FormField,
    FormLabel,
    FormInput,
    FormSelect,
    ErrorMessage
} from "../../uikit";
import { ConfirmModal } from "../../Components/Modals/ConfirmModal";
import { validarCPF, validarEmail, validarTelefone, validarCREF, validarCampoObrigatorio, formatarCPF, formatarTelefone, formatarCREF } from "../../utils/validations";

interface Treinador {
  id: string;
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  especialidade: string;
  cref: string;
  dataContratacao: string;
  status: 'ativo' | 'inativo' | 'arquivado';
}

function Trainers() {
    const [treinadores, setTreinadores] = useState<Treinador[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [treinadorEditando, setTreinadorEditando] = useState<Treinador | null>(null);
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);
    const [showConfirmArchive, setShowConfirmArchive] = useState(false);
    const [treinadorParaExcluir, setTreinadorParaExcluir] = useState<Treinador | null>(null);
    const [treinadorParaArquivar, setTreinadorParaArquivar] = useState<Treinador | null>(null);

    const [formData, setFormData] = useState({
        nome: '',
        cpf: '',
        telefone: '',
        email: '',
        especialidade: 'Musculação',
        cref: '',
        dataContratacao: '',
        status: 'ativo' as 'ativo' | 'inativo' | 'arquivado'
    });

    const [errors, setErrors] = useState<{[key: string]: string}>({});

    useEffect(() => {
        carregarDados();
    }, []);

    const carregarDados = async () => {
        try {
            setLoading(true);
            const dados = await getTreinadores();
            setTreinadores(dados);
        } catch (error) {
            console.error('Erro ao carregar treinadores:', error);
            alert('Erro ao carregar treinadores!');
        } finally {
            setLoading(false);
        }
    };

    const validarFormulario = (): boolean => {
        const novosErros: {[key: string]: string} = {};

        if (!validarCampoObrigatorio(formData.nome, 3)) {
            novosErros.nome = 'Nome deve ter no mínimo 3 caracteres';
        }

        if (!validarCPF(formData.cpf)) {
            novosErros.cpf = 'CPF inválido';
        }

        if (!validarTelefone(formData.telefone)) {
            novosErros.telefone = 'Telefone inválido';
        }

        if (!validarEmail(formData.email)) {
            novosErros.email = 'Email inválido';
        }

        if (!validarCREF(formData.cref)) {
            novosErros.cref = 'CREF inválido (mínimo 6 dígitos)';
        }

        if (!validarCampoObrigatorio(formData.dataContratacao)) {
            novosErros.dataContratacao = 'Data de contratação é obrigatória';
        }

        setErrors(novosErros);
        return Object.keys(novosErros).length === 0;
    };

    const handleInputChange = (field: string, value: string) => {
        if (field === 'cpf') {
            value = formatarCPF(value);
        } else if (field === 'telefone') {
            value = formatarTelefone(value);
        } else if (field === 'cref') {
            value = formatarCREF(value);
        }

        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const resetForm = () => {
        setFormData({
            nome: '',
            cpf: '',
            telefone: '',
            email: '',
            especialidade: 'Musculação',
            cref: '',
            dataContratacao: '',
            status: 'ativo'
        });
        setErrors({});
    };

    const handleCriar = async () => {
        if (!validarFormulario()) return;

        try {
            const novoTreinador = {
                ...formData,
                id: Date.now().toString()
            };
            await createTreinador(novoTreinador);
            await carregarDados();
            setIsCreateModalOpen(false);
            resetForm();
            alert('Treinador cadastrado com sucesso!');
        } catch (error) {
            console.error('Erro ao criar treinador:', error);
            alert('Erro ao cadastrar treinador!');
        }
    };

    const handleEditar = (treinador: Treinador) => {
        setTreinadorEditando(treinador);
        setFormData({
            nome: treinador.nome,
            cpf: treinador.cpf,
            telefone: treinador.telefone,
            email: treinador.email,
            especialidade: treinador.especialidade,
            cref: treinador.cref,
            dataContratacao: treinador.dataContratacao,
            status: treinador.status
        });
        setIsEditModalOpen(true);
    };

    const handleSalvarEdicao = async () => {
        if (!validarFormulario() || !treinadorEditando) return;

        try {
            await updateTreinador(treinadorEditando.id, {
                ...treinadorEditando,
                ...formData
            });
            await carregarDados();
            setIsEditModalOpen(false);
            setTreinadorEditando(null);
            resetForm();
            alert('Treinador atualizado com sucesso!');
        } catch (error) {
            console.error('Erro ao atualizar treinador:', error);
            alert('Erro ao atualizar treinador!');
        }
    };

    const handleArquivar = (treinador: Treinador) => {
        setTreinadorParaArquivar(treinador);
        setShowConfirmArchive(true);
    };

    const confirmarArquivamento = async () => {
        if (!treinadorParaArquivar) return;

        try {
            await updateTreinador(treinadorParaArquivar.id, {
                ...treinadorParaArquivar,
                status: 'arquivado'
            });
            await carregarDados();
            alert('Treinador arquivado com sucesso!');
        } catch (error) {
            console.error('Erro ao arquivar:', error);
            alert('Erro ao arquivar treinador!');
        }
        setShowConfirmArchive(false);
        setTreinadorParaArquivar(null);
    };

    const handleExcluir = (treinador: Treinador) => {
        setTreinadorParaExcluir(treinador);
        setShowConfirmDelete(true);
    };

    const confirmarExclusao = async () => {
        if (!treinadorParaExcluir) return;

        try {
            await deleteTreinador(treinadorParaExcluir.id);
            setTreinadores(treinadores.filter(t => t.id !== treinadorParaExcluir.id));
            alert('Treinador excluído com sucesso!');
        } catch (error) {
            console.error('Erro ao excluir:', error);
            alert('Erro ao excluir treinador!');
        }
        setShowConfirmDelete(false);
        setTreinadorParaExcluir(null);
    };

    const treinadoresFiltrados = treinadores.filter(treinador =>
        treinador.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        treinador.especialidade.toLowerCase().includes(searchTerm.toLowerCase()) ||
        treinador.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <MainContent>
                <TitlePage>Carregando...</TitlePage>
            </MainContent>
        );
    }

    return (
        <MainContent>
            <TitlePage>Treinadores</TitlePage>
            
            <Container>
                <SearchContainer>
                    <SearchIcon>
                        <FiSearch />
                    </SearchIcon>
                    <SearchInput
                        type="text"
                        placeholder="Procurar por nome, especialidade ou status..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </SearchContainer>

                <TableHeader>
                    <HeaderItem>Nome</HeaderItem>
                    <HeaderItem>Especialidade</HeaderItem>
                    <HeaderItem>CREF</HeaderItem>
                    <HeaderItem>Status</HeaderItem>
                    <HeaderItem style={{ width: '120px' }}></HeaderItem>
                </TableHeader>

                {treinadoresFiltrados.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                        {searchTerm ? 'Nenhum resultado encontrado.' : 'Nenhum treinador cadastrado ainda.'}
                    </div>
                ) : (
                    treinadoresFiltrados.map((treinador) => (
                        <TableRow key={treinador.id}>
                            <DataItem>{treinador.nome}</DataItem>
                            <DataItem>{treinador.especialidade}</DataItem>
                            <DataItem>{treinador.cref}</DataItem>
                            <DataItem>{treinador.status}</DataItem>
                            
                            <ActionsContainer className="actions">
                                <ActionButton 
                                    variant="edit" 
                                    onClick={() => handleEditar(treinador)}
                                    title="Editar"
                                >
                                    <FiEdit2 />
                                </ActionButton>
                                
                                <ActionButton 
                                    variant="archive" 
                                    onClick={() => handleArquivar(treinador)}
                                    title="Arquivar"
                                >
                                    <FiArchive />
                                </ActionButton>
                                
                                <ActionButton 
                                    variant="delete" 
                                    onClick={() => handleExcluir(treinador)}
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

            {/* Modal Criar */}
            <PopupOverlay isOpen={isCreateModalOpen} onClick={() => setIsCreateModalOpen(false)}>
                <PopupContainer onClick={(e) => e.stopPropagation()}>
                        <PopupHeader>
                            <h2 style={{ color: '#000', margin: 0 }}>Cadastrar Treinador</h2>
                        </PopupHeader>
                        <PopupBody>
                            <FormField>
                                <FormLabel>Nome *</FormLabel>
                                <FormInput
                                    value={formData.nome}
                                    onChange={(e) => handleInputChange('nome', e.target.value)}
                                    hasError={!!errors.nome}
                                />
                                {errors.nome && <ErrorMessage>{errors.nome}</ErrorMessage>}
                            </FormField>

                            <FormField>
                                <FormLabel>CPF *</FormLabel>
                                <FormInput
                                    value={formData.cpf}
                                    onChange={(e) => handleInputChange('cpf', e.target.value)}
                                    placeholder="000.000.000-00"
                                    maxLength={14}
                                    hasError={!!errors.cpf}
                                />
                                {errors.cpf && <ErrorMessage>{errors.cpf}</ErrorMessage>}
                            </FormField>

                            <FormField>
                                <FormLabel>Telefone *</FormLabel>
                                <FormInput
                                    value={formData.telefone}
                                    onChange={(e) => handleInputChange('telefone', e.target.value)}
                                    placeholder="(00) 00000-0000"
                                    maxLength={15}
                                    hasError={!!errors.telefone}
                                />
                                {errors.telefone && <ErrorMessage>{errors.telefone}</ErrorMessage>}
                            </FormField>

                            <FormField>
                                <FormLabel>Email *</FormLabel>
                                <FormInput
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => handleInputChange('email', e.target.value)}
                                    hasError={!!errors.email}
                                />
                                {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
                            </FormField>

                            <FormField>
                                <FormLabel>Especialidade *</FormLabel>
                                <FormSelect
                                    value={formData.especialidade}
                                    onChange={(e) => handleInputChange('especialidade', e.target.value)}
                                >
                                    <option value="Musculação">Musculação</option>
                                </FormSelect>
                            </FormField>

                            <FormField>
                                <FormLabel>CREF *</FormLabel>
                                <FormInput
                                    value={formData.cref}
                                    onChange={(e) => handleInputChange('cref', e.target.value)}
                                    placeholder="123456-G/SP"
                                    maxLength={13}
                                    hasError={!!errors.cref}
                                />
                                {errors.cref && <ErrorMessage>{errors.cref}</ErrorMessage>}
                            </FormField>

                            <FormField>
                                <FormLabel>Data de Contratação *</FormLabel>
                                <FormInput
                                    type="date"
                                    value={formData.dataContratacao}
                                    onChange={(e) => handleInputChange('dataContratacao', e.target.value)}
                                    hasError={!!errors.dataContratacao}
                                />
                                {errors.dataContratacao && <ErrorMessage>{errors.dataContratacao}</ErrorMessage>}
                            </FormField>
                        </PopupBody>
                        <PopupFooter>
                            <Button variant="secondary" onClick={() => {
                                setIsCreateModalOpen(false);
                                resetForm();
                            }}>
                                Cancelar
                            </Button>
                            <Button onClick={handleCriar}>Salvar</Button>
                        </PopupFooter>
                    </PopupContainer>
            </PopupOverlay>

            {/* Modal Editar */}
            <PopupOverlay isOpen={isEditModalOpen} onClick={() => setIsEditModalOpen(false)}>
                    <PopupContainer onClick={(e) => e.stopPropagation()}>
                        <PopupHeader>
                            <h2 style={{ color: '#000', margin: 0 }}>Editar Treinador</h2>
                        </PopupHeader>
                        <PopupBody>
                            <FormField>
                                <FormLabel>Nome *</FormLabel>
                                <FormInput
                                    value={formData.nome}
                                    onChange={(e) => handleInputChange('nome', e.target.value)}
                                    hasError={!!errors.nome}
                                />
                                {errors.nome && <ErrorMessage>{errors.nome}</ErrorMessage>}
                            </FormField>

                            <FormField>
                                <FormLabel>CPF *</FormLabel>
                                <FormInput
                                    value={formData.cpf}
                                    onChange={(e) => handleInputChange('cpf', e.target.value)}
                                    placeholder="000.000.000-00"
                                    maxLength={14}
                                    hasError={!!errors.cpf}
                                />
                                {errors.cpf && <ErrorMessage>{errors.cpf}</ErrorMessage>}
                            </FormField>

                            <FormField>
                                <FormLabel>Telefone *</FormLabel>
                                <FormInput
                                    value={formData.telefone}
                                    onChange={(e) => handleInputChange('telefone', e.target.value)}
                                    placeholder="(00) 00000-0000"
                                    maxLength={15}
                                    hasError={!!errors.telefone}
                                />
                                {errors.telefone && <ErrorMessage>{errors.telefone}</ErrorMessage>}
                            </FormField>

                            <FormField>
                                <FormLabel>Email *</FormLabel>
                                <FormInput
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => handleInputChange('email', e.target.value)}
                                    hasError={!!errors.email}
                                />
                                {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
                            </FormField>

                            <FormField>
                                <FormLabel>Especialidade *</FormLabel>
                                <FormSelect
                                    value={formData.especialidade}
                                    onChange={(e) => handleInputChange('especialidade', e.target.value)}
                                >
                                    <option value="Musculação">Musculação</option>
                                </FormSelect>
                            </FormField>

                            <FormField>
                                <FormLabel>CREF *</FormLabel>
                                <FormInput
                                    value={formData.cref}
                                    onChange={(e) => handleInputChange('cref', e.target.value)}
                                    placeholder="123456-G/SP"
                                    maxLength={13}
                                    hasError={!!errors.cref}
                                />
                                {errors.cref && <ErrorMessage>{errors.cref}</ErrorMessage>}
                            </FormField>

                            <FormField>
                                <FormLabel>Data de Contratação *</FormLabel>
                                <FormInput
                                    type="date"
                                    value={formData.dataContratacao}
                                    onChange={(e) => handleInputChange('dataContratacao', e.target.value)}
                                    hasError={!!errors.dataContratacao}
                                />
                                {errors.dataContratacao && <ErrorMessage>{errors.dataContratacao}</ErrorMessage>}
                            </FormField>

                            <FormField>
                                <FormLabel>Status *</FormLabel>
                                <FormSelect
                                    value={formData.status}
                                    onChange={(e) => handleInputChange('status', e.target.value)}
                                >
                                    <option value="ativo">Ativo</option>
                                    <option value="inativo">Inativo</option>
                                    <option value="arquivado">Arquivado</option>
                                </FormSelect>
                            </FormField>
                        </PopupBody>
                        <PopupFooter>
                            <Button variant="secondary" onClick={() => {
                                setIsEditModalOpen(false);
                                setTreinadorEditando(null);
                                resetForm();
                            }}>
                                Cancelar
                            </Button>
                            <Button onClick={handleSalvarEdicao}>Salvar</Button>
                        </PopupFooter>
                    </PopupContainer>
            </PopupOverlay>

            <ConfirmModal
                isOpen={showConfirmDelete}
                title="Confirmar Exclusão"
                message={`Tem certeza que deseja excluir ${treinadorParaExcluir?.nome}?`}
                confirmText="Sim, excluir"
                cancelText="Cancelar"
                variant="danger"
                onConfirm={confirmarExclusao}
                onCancel={() => setShowConfirmDelete(false)}
            />

            <ConfirmModal
                isOpen={showConfirmArchive}
                title="Confirmar Arquivamento"
                message={`Tem certeza que deseja arquivar ${treinadorParaArquivar?.nome}?`}
                confirmText="Sim, arquivar"
                cancelText="Cancelar"
                variant="warning"
                onConfirm={confirmarArquivamento}
                onCancel={() => setShowConfirmArchive(false)}
            />
        </MainContent>
    );
}

export default Trainers;
