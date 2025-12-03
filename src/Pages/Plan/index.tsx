import React, { useState, useEffect } from 'react'; 
import GerenciarPlanos from './GerenciarPlanos';
import { getPlanos, createPlano } from '../../axios';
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

import { MainContent, TitlePage, Container, ButtonContainer } from '../../uikit';

interface Plano {
  id: string;
  nome: string;
  descricao: string;
  valorCentavos: string;
  intervalo: string;
  diasTeste: string;
  ativo: string;
  categoria: string;
}

const Plan: React.FC = () => {
  const [planos, setPlanos] = useState<Plano[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Busca planos ao carregar o componente
  useEffect(() => {
    carregarPlanos();
  }, []);

  const carregarPlanos = async () => {
    try {
      setLoading(true);
      const dados = await getPlanos();
      setPlanos(dados);
    } catch (error) {
      console.error('Erro ao carregar planos:', error);
      alert('Erro ao carregar planos!');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Salva no backend quando adiciona
  const handleAdicionarPlano = async (novoPlano: Plano) => {
    try {
      const planoSalvo = await createPlano(novoPlano);
      setPlanos([...planos, planoSalvo]);
      alert('Plano criado com sucesso!');
    } catch (error) {
      console.error('Erro ao criar plano:', error);
      alert('Erro ao criar plano!');
    }
  };

  const formatarValor = (centavos: string) => {
    const valor = parseInt(centavos) / 100;
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  // ✅ Loading state
  if (loading) {
    return (
      <MainContent>
        <TitlePage>Carregando...</TitlePage>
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
          <EmptyStateIcon>🏋️‍♂️</EmptyStateIcon>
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
                    <PlanCardBadge ativo={plano.ativo === 'true'}>
                      {plano.ativo === 'true' ? 'Ativo' : 'Inativo'}
                    </PlanCardBadge>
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
        </>
      )}
    </MainContent>
  );
};

export default Plan;