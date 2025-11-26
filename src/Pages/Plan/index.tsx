import React, { useState } from 'react';
import GerenciarPlanos from './GerenciarPlanos';
import { 
  EmptyStateContainer, 
  EmptyStateIcon, 
  EmptyStateTitle, 
  EmptyStateDescription,
  PlansContainer,
  PlansHeader,
  PlansGrid,
  PlanCard,
  PlanCardHeader,
  PlanCardTitle,
  PlanCardPrice,
  PlanCardDescription,
  PlanCardInfo,
  PlanCardBadge
} from './style';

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

  // Função que recebe o novo plano do popup
  const handleAdicionarPlano = (novoPlano: Plano) => {
    setPlanos([...planos, novoPlano]);
  };

  // Formata o valor em centavos para reais
  const formatarValor = (centavos: string) => {
    const valor = parseInt(centavos) / 100;
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <>
      {planos.length === 0 ? (
        // Estado vazio - Primeira vez
        <EmptyStateContainer>
          <EmptyStateIcon>🏋️‍♂️</EmptyStateIcon>
          <EmptyStateTitle>Vamos começar a configurar seus planos?</EmptyStateTitle>
          <EmptyStateDescription>
            Crie planos personalizados para sua academia e comece a gerenciar suas assinaturas de forma simples e eficiente.
          </EmptyStateDescription>
          <GerenciarPlanos onSalvar={handleAdicionarPlano} />
        </EmptyStateContainer>
      ) : (
        // Quando já tem planos criados
        <PlansContainer>
          <PlansHeader>
            <div>
              <h1>Planos da Academia</h1>
              <p>Gerencie os planos de assinatura disponíveis para seus clientes</p>
            </div>
            <GerenciarPlanos onSalvar={handleAdicionarPlano} />
          </PlansHeader>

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
        </PlansContainer>
      )}
    </>
  );
};

export default Plan;