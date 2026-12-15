import React, { useState } from 'react'; 
import GerenciarPlanos from './GerenciarPlanos';
import { useData } from '../../hooks/useData';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { showSuccess, showError, showWarning } from '../../utils/toast';
import { SkeletonLoader } from '../../Components/Common';
import { 
  EmptyStateIcon, 
  EmptyStateTitle, 
  EmptyStateDescription,
  PlansGrid,
  PlanCard,
  PlanCardHeader,
  PlanCardTitle,
  PlanCardPrice,
  PlanCardDescription,
  PlanCardInfo,
  PlanCardBadge
} from './style';

import { 
  MainContent, 
  TitlePage, 
  Container, 
  ButtonContainer,
  PopupOverlay,
  PopupContainer,
  PopupHeader,
  PopupBody,
  PopupFooter,
  FormField,
  FormLabel,
  FormInput,
  ErrorMessage,
  Button
} from '../../uikit';
import { ConfirmModal } from '../../Components/Modals/ConfirmModal';
import { validarCampoObrigatorio, validarValorPositivo } from '../../utils/validations';

// Plano da lista (vem do DataContext, já salvo no backend)
interface Plano {
  id: string;
  nome: string;
  descricao: string;
  valorCentavos: string;
  intervalo: string;
  diasTeste: string;
  ativo: string;
  categoria: string;
  modalityId?: string; // Opcional - usado internamente
}

// Plano criado no formulário: o id e o status são gerados pelo backend
type NovoPlano = Omit<Plano, 'id' | 'ativo'> & Partial<Pick<Plano, 'id' | 'ativo'>>;

const Plan: React.FC = () => {
  const { planos, membros, loading, addPlano, updatePlano, deletePlano } = useData();
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [planoEditando, setPlanoEditando] = useState<Plano | null>(null);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [planoParaExcluir, setPlanoParaExcluir] = useState<Plano | null>(null);
  
  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    valorCentavos: '',
    intervalo: '',
    diasTeste: '',
    ativo: '',
    categoria: ''
  });
  
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const handleAdicionarPlano = async (novoPlano: NovoPlano) => {
    try {
      await addPlano(novoPlano);
      showSuccess('Plano criado com sucesso!');
    } catch (error) {
      console.error('Erro ao criar plano:', error);
      showError('Erro ao criar plano!');
    }
  };

  const validarFormulario = (): boolean => {
    const novosErros: {[key: string]: string} = {};

    if (!validarCampoObrigatorio(formData.nome, 3)) {
      novosErros.nome = 'Nome deve ter no mínimo 3 caracteres';
    }

    if (!validarCampoObrigatorio(formData.valorCentavos)) {
      novosErros.valorCentavos = 'Valor é obrigatório';
    } else if (!validarValorPositivo(formData.valorCentavos)) {
      novosErros.valorCentavos = 'Valor deve ser um número positivo';
    }

    if (!validarCampoObrigatorio(formData.intervalo)) {
      novosErros.intervalo = 'Intervalo é obrigatório';
    }

    if (!validarCampoObrigatorio(formData.categoria)) {
      novosErros.categoria = 'Categoria é obrigatória';
    }

    setErrors(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const resetForm = () => {
    setFormData({
      nome: '',
      descricao: '',
      valorCentavos: '',
      intervalo: '',
      diasTeste: '',
      ativo: '',
      categoria: ''
    });
    setErrors({});
  };

  const handleEditar = (plano: Plano) => {
    setPlanoEditando(plano);
    setFormData({
      nome: plano.nome,
      descricao: plano.descricao,
      valorCentavos: plano.valorCentavos,
      intervalo: plano.intervalo,
      diasTeste: plano.diasTeste,
      ativo: plano.ativo,
      categoria: plano.categoria
    });
    setIsEditModalOpen(true);
  };

  const handleSalvarEdicao = async () => {
    if (!validarFormulario() || !planoEditando) return;

    try {
      await updatePlano(planoEditando.id, {
        ...planoEditando,
        ...formData
      });
      setIsEditModalOpen(false);
      setPlanoEditando(null);
      resetForm();
      showSuccess('Plano atualizado com sucesso!');
    } catch (error) {
      console.error('Erro ao atualizar plano:', error);
      showError('Erro ao atualizar plano!');
    }
  };

  const handleExcluir = (plano: Plano) => {
    const membrosComPlano = membros.filter(m => m.idPlan === plano.id);
    
    if (membrosComPlano.length > 0) {
      showWarning(`Não é possível excluir este plano. Existem ${membrosComPlano.length} membro(s) vinculado(s) a ele.`);
      return;
    }
    
    setPlanoParaExcluir(plano);
    setShowConfirmDelete(true);
  };

  const confirmarExclusao = async () => {
    if (!planoParaExcluir) return;

    try {
      await deletePlano(planoParaExcluir.id);
      showSuccess('Plano excluído com sucesso!');
    } catch (error) {
      console.error('Erro ao excluir plano:', error);
      showError('Erro ao excluir plano!');
    }
    setShowConfirmDelete(false);
    setPlanoParaExcluir(null);
  };

  const formatarValor = (centavos: string) => {
    const valor = parseInt(centavos) / 100;
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  if (loading) {
    return (
      <MainContent>
        <TitlePage>Planos da Academia</TitlePage>
        <Container>
          <SkeletonLoader rows={3} height="200px" gap="16px" />
        </Container>
      </MainContent>
    );
  }

  return (
    <MainContent>
      {planos.length === 0 ? (
        <Container style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          minHeight: '60vh'
        }}>
          <EmptyStateIcon>🏋️</EmptyStateIcon>
          <EmptyStateTitle>Vamos começar a configurar seus planos?</EmptyStateTitle>
          <EmptyStateDescription>
            Crie planos personalizados para sua academia e comece a gerenciar suas assinaturas de forma simples e eficiente.
          </EmptyStateDescription>
          <div style={{ marginTop: '20px' }}>
            <GerenciarPlanos onSalvar={handleAdicionarPlano} />
          </div>
        </Container>
      ) : (
        <>
          <TitlePage>Planos da Academia</TitlePage>
          
          <Container>
            <PlansGrid>
              {planos.map((plano) => (
                <PlanCard key={plano.id}>
                  <PlanCardHeader>
                    <PlanCardTitle>{plano.nome}</PlanCardTitle>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexShrink: 0 }}>
                      <PlanCardBadge $ativo={plano.ativo === 'true'}>
                        {plano.ativo === 'true' ? 'Ativo' : 'Inativo'}
                      </PlanCardBadge>
                      <button
                        onClick={() => handleEditar(plano)}
                        title="Editar"
                        style={{
                          background: '#3b82f6',
                          border: 'none',
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        <FiEdit2 style={{ color: '#fff', fontSize: '16px' }} />
                      </button>
                      <button
                        onClick={() => handleExcluir(plano)}
                        title="Excluir"
                        style={{
                          background: '#ef4444',
                          border: 'none',
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        <FiTrash2 style={{ color: '#fff', fontSize: '16px' }} />
                      </button>
                    </div>
                  </PlanCardHeader>

                  <PlanCardPrice>
                    {formatarValor(plano.valorCentavos)}
                    <span>/{plano.intervalo}</span>
                  </PlanCardPrice>

                  <PlanCardDescription>{plano.descricao}</PlanCardDescription>

                  <PlanCardInfo>
                    <div>
                      <strong>Categoria:</strong> {plano.categoria}
                    </div>
                    <div>
                      <strong>Período de teste:</strong> {plano.diasTeste} dias
                    </div>
                    <div>
                      <strong>ID:</strong> {plano.id}
                    </div>
                  </PlanCardInfo>
                </PlanCard>
              ))}
            </PlansGrid>
          </Container>

          <ButtonContainer>
            <GerenciarPlanos onSalvar={handleAdicionarPlano} />
          </ButtonContainer>

          <PopupOverlay $isOpen={isEditModalOpen} onClick={() => setIsEditModalOpen(false)}>
            <PopupContainer onClick={(e) => e.stopPropagation()}>
              <PopupHeader>
                <h2 style={{ color: '#000', margin: 0 }}>Editar Plano</h2>
              </PopupHeader>
              <PopupBody>
                <FormField>
                  <FormLabel>Nome do Plano *</FormLabel>
                  <FormInput
                    value={formData.nome}
                    onChange={(e) => handleInputChange('nome', e.target.value)}
                    $hasError={!!errors.nome}
                  />
                  {errors.nome && <ErrorMessage>{errors.nome}</ErrorMessage>}
                </FormField>

                <FormField>
                  <FormLabel>Descrição</FormLabel>
                  <FormInput
                    value={formData.descricao}
                    onChange={(e) => handleInputChange('descricao', e.target.value)}
                  />
                </FormField>

                <FormField>
                  <FormLabel>Valor em centavos *</FormLabel>
                  <FormInput
                    value={formData.valorCentavos}
                    onChange={(e) => handleInputChange('valorCentavos', e.target.value.replace(/\D/g, ''))}
                    placeholder="9900 (equivale a R$ 99,00)"
                    $hasError={!!errors.valorCentavos}
                  />
                  {errors.valorCentavos && <ErrorMessage>{errors.valorCentavos}</ErrorMessage>}
                </FormField>

                <FormField>
                  <FormLabel>Intervalo *</FormLabel>
                  <FormInput
                    value={formData.intervalo}
                    onChange={(e) => handleInputChange('intervalo', e.target.value)}
                    placeholder="Mensal, Semestral, Anual"
                    $hasError={!!errors.intervalo}
                  />
                  {errors.intervalo && <ErrorMessage>{errors.intervalo}</ErrorMessage>}
                </FormField>

                <FormField>
                  <FormLabel>Dias de teste</FormLabel>
                  <FormInput
                    value={formData.diasTeste}
                    onChange={(e) => handleInputChange('diasTeste', e.target.value)}
                    placeholder="Número de dias"
                  />
                </FormField>

                <FormField>
                  <FormLabel>Status *</FormLabel>
                  <select
                    value={formData.ativo}
                    onChange={(e) => handleInputChange('ativo', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '6px',
                      border: '1px solid #ddd',
                      fontSize: '14px'
                    }}
                  >
                    <option value="true">Ativo</option>
                    <option value="false">Inativo</option>
                  </select>
                </FormField>

                <FormField>
                  <FormLabel>Categoria *</FormLabel>
                  <FormInput
                    value={formData.categoria}
                    onChange={(e) => handleInputChange('categoria', e.target.value)}
                    placeholder="Musculação, Luta..."
                    $hasError={!!errors.categoria}
                  />
                  {errors.categoria && <ErrorMessage>{errors.categoria}</ErrorMessage>}
                </FormField>
              </PopupBody>
              <PopupFooter>
                <Button $variant="secondary" onClick={() => {
                  setIsEditModalOpen(false);
                  setPlanoEditando(null);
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
            message={`Tem certeza que deseja excluir o plano "${planoParaExcluir?.nome}"?`}
            confirmText="Sim, excluir"
            cancelText="Cancelar"
            variant="danger"
            onConfirm={confirmarExclusao}
            onCancel={() => setShowConfirmDelete(false)}
          />
        </>
      )}
    </MainContent>
  );
};

export default Plan;
