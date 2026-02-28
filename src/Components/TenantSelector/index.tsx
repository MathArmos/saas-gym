import React, { useState } from 'react';
import styled from 'styled-components';
import { useTenant } from '../../hooks/useTenant';
import { useAuth } from '../../hooks/useAuth';
import type { Tenant } from '../../axios';
import {
  PopupOverlay,
  PopupContainer,
  PopupHeader,
  PopupTitle,
  PopupCloseButton,
  PopupBody,
  PopupFooter,
  Button
} from '../../uikit';

// ========================================
// Styled Components
// ========================================

const SelectorWrapper = styled.div`
  position: relative;
`;

const CurrentTenantButton = styled.button<{ $hasSelection: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  background: ${props => props.$hasSelection ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f0f0f0'};
  color: ${props => props.$hasSelection ? '#fff' : '#666'};
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
  min-width: 200px;
  justify-content: space-between;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const TenantIcon = styled.span`
  font-size: 18px;
`;

const TenantName = styled.span`
  flex: 1;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ChevronIcon = styled.span`
  font-size: 12px;
`;

const TenantList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 400px;
  overflow-y: auto;
`;

const TenantCard = styled.button<{ $isSelected: boolean; $isActive: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: ${props => props.$isSelected ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f8f9fa'};
  color: ${props => props.$isSelected ? '#fff' : '#333'};
  border: 2px solid ${props => props.$isSelected ? '#667eea' : 'transparent'};
  border-radius: 10px;
  cursor: ${props => props.$isActive ? 'pointer' : 'not-allowed'};
  opacity: ${props => props.$isActive ? 1 : 0.5};
  font-family: 'Poppins', sans-serif;
  text-align: left;
  transition: all 0.2s ease;
  width: 100%;

  &:hover {
    ${props => props.$isActive && !props.$isSelected && `
      background: #e9ecef;
      border-color: #667eea;
    `}
  }
`;

const TenantCardIcon = styled.div<{ $isSelected: boolean }>`
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: ${props => props.$isSelected ? 'rgba(255,255,255,0.2)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;

const TenantCardInfo = styled.div`
  flex: 1;
`;

const TenantCardName = styled.div`
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
`;

const TenantCardSlug = styled.div<{ $isSelected: boolean }>`
  font-size: 12px;
  color: ${props => props.$isSelected ? 'rgba(255,255,255,0.8)' : '#666'};
`;

const TenantCardBadge = styled.span<{ $isActive: boolean }>`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  background: ${props => props.$isActive ? '#28a745' : '#dc3545'};
  color: #fff;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #666;

  svg {
    width: 64px;
    height: 64px;
    margin-bottom: 16px;
    opacity: 0.5;
  }

  h3 {
    margin: 0 0 8px 0;
    color: #333;
  }

  p {
    margin: 0;
    font-size: 14px;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  margin-bottom: 16px;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }

  &::placeholder {
    color: #999;
  }
`;

// ========================================
// Component
// ========================================

const TenantSelector: React.FC = () => {
  const { tenants, currentTenant, isLoading, selectTenant, clearTenant } = useTenant();
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Apenas SaasAdmin pode ver o seletor
  const isSaasAdmin = user?.userType === 'saas_admin';
  if (!isSaasAdmin) return null;

  const filteredTenants = tenants.filter(tenant =>
    tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectTenant = (tenant: Tenant) => {
    if (!tenant.isActive) return;
    selectTenant(tenant);
    setIsOpen(false);
    setSearchTerm('');
    // Recarrega a página para atualizar os dados do novo tenant
    window.location.reload();
  };

  const handleClearTenant = () => {
    clearTenant();
    setIsOpen(false);
    window.location.reload();
  };

  return (
    <SelectorWrapper>
      <CurrentTenantButton
        $hasSelection={!!currentTenant}
        onClick={() => setIsOpen(true)}
      >
        <TenantIcon>{currentTenant ? '🏢' : '🔍'}</TenantIcon>
        <TenantName>
          {currentTenant ? currentTenant.name : 'Selecionar Academia'}
        </TenantName>
        <ChevronIcon>▼</ChevronIcon>
      </CurrentTenantButton>

      <PopupOverlay $isOpen={isOpen} onClick={() => setIsOpen(false)}>
        <PopupContainer $size="medium" onClick={(e) => e.stopPropagation()}>
          <PopupHeader>
            <PopupTitle>Selecionar Academia</PopupTitle>
            <PopupCloseButton onClick={() => setIsOpen(false)}>
              ×
            </PopupCloseButton>
          </PopupHeader>

          <PopupBody>
            <SearchInput
              type="text"
              placeholder="Buscar por nome ou slug..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
            />

            {isLoading ? (
              <EmptyState>
                <p>Carregando academias...</p>
              </EmptyState>
            ) : filteredTenants.length === 0 ? (
              <EmptyState>
                <h3>Nenhuma academia encontrada</h3>
                <p>
                  {searchTerm
                    ? 'Tente outro termo de busca'
                    : 'Cadastre uma academia primeiro'}
                </p>
              </EmptyState>
            ) : (
              <TenantList>
                {filteredTenants.map((tenant) => (
                  <TenantCard
                    key={tenant.id}
                    $isSelected={currentTenant?.id === tenant.id}
                    $isActive={tenant.isActive}
                    onClick={() => handleSelectTenant(tenant)}
                  >
                    <TenantCardIcon $isSelected={currentTenant?.id === tenant.id}>
                      🏋️
                    </TenantCardIcon>
                    <TenantCardInfo>
                      <TenantCardName>{tenant.name}</TenantCardName>
                      <TenantCardSlug $isSelected={currentTenant?.id === tenant.id}>
                        /{tenant.slug}
                      </TenantCardSlug>
                    </TenantCardInfo>
                    <TenantCardBadge $isActive={tenant.isActive}>
                      {tenant.isActive ? 'Ativo' : 'Inativo'}
                    </TenantCardBadge>
                  </TenantCard>
                ))}
              </TenantList>
            )}
          </PopupBody>

          {currentTenant && (
            <PopupFooter>
              <Button $variant="secondary" onClick={handleClearTenant}>
                Limpar Seleção
              </Button>
            </PopupFooter>
          )}
        </PopupContainer>
      </PopupOverlay>
    </SelectorWrapper>
  );
};

export default TenantSelector;
