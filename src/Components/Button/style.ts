// Components/Sidebar/style.ts
import styled from 'styled-components';

interface SidebarButtonProps {
  isActive?: boolean;
}

export const SidebarButton = styled.button<SidebarButtonProps>`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 24px;
  background-color: ${props => props.isActive ? '#4F46E5' : 'transparent'};
  color: ${props => props.isActive ? '#FFFFFF' : '#9CA3AF'};
  border: none;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  text-align: left;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${props => props.isActive ? '#4F46E5' : 'rgba(51, 65, 85, 0.5)'};
  }
`;

export const SidebarButtonIcon = styled.span`
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const SidebarButtonLabel = styled.span`
  font-weight: 500;
  font-size: 16px;
`;