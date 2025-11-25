// Components/Sidebar/style.ts
import styled from 'styled-components';

interface SidebarButtonProps {
  isActive?: boolean;
}

export const SidebarButton = styled.button<SidebarButtonProps>`
  width: 80%;
  display: flex;
  align-items: center;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  gap: 12px;
  padding: 14px 24px;

  background: ${({ isActive }) =>
    isActive
      ? 'linear-gradient(90deg, #6b5cff, #9f5cff, #ff7ee5)'
      : 'transparent'};

  box-shadow: ${({ isActive }) => 
    isActive
      ?'0 0 12px rgba(109, 89, 255, 0.4)'
    : 'none'};

  color: #FFFFFF;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  text-align: left;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ isActive }) =>
      isActive
        ? 'linear-gradient(90deg, #6b5cff, #9f5cff, #ff7ee5)' // mantém
        : 'rgba(51, 65, 85, 0.5)'};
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
