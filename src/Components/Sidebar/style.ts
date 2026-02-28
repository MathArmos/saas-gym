import styled from 'styled-components';

export const SideBarContainer = styled.div`
  width: 240px;
  min-width: 240px;
  background: ${({ theme }) => theme.sidebarBg};
  color: ${({ theme }) => theme.text};
  padding: 24px 12px;
  box-shadow: ${({ theme }) => theme.shadow};
  height: calc(100vh - 24px);
  border-radius: 16px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;

  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const SidebarLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 12px;
  margin-bottom: 28px;

  .logo-icon {
    width: 36px;
    height: 36px;
    background: ${({ theme }) => theme.accent};
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    color: ${({ theme }) => theme.textInverse};
  }

  .logo-text {
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    font-weight: 700;
    color: ${({ theme }) => theme.text};
    letter-spacing: 0.5px;
  }
`;

export const SidebarNav = styled.nav`
  display: flex;
  flex-direction: column;
  flex: 1;
`;

export const NavGroupSection = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 8px;
`;

export const NavGroupLabel = styled.span`
  font-family: 'Inter', sans-serif;
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => theme.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 10px 12px 4px;
`;

export const NavItem = styled.button<{ $isActive?: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  transition: background 0.15s ease, color 0.15s ease;
  background: ${({ $isActive, theme }) => ($isActive ? theme.accent : 'transparent')};
  color: ${({ $isActive, theme }) => ($isActive ? theme.textInverse : '#374151')};

  svg {
    flex-shrink: 0;
    color: inherit;
  }

  &:hover {
    background: ${({ $isActive, theme }) => ($isActive ? theme.accent : theme.border)};
    color: ${({ $isActive, theme }) => ($isActive ? theme.textInverse : theme.text)};
  }
`;

export const SidebarFooter = styled.div`
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

export const SidebarUserCard = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.border};
  }
`;

export const SidebarUserAvatar = styled.div`
  width: 36px;
  height: 36px;
  min-width: 36px;
  background: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.textInverse};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  font-weight: 600;
`;

export const SidebarUserInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

export const SidebarUserName = styled.div`
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const SidebarUserRole = styled.div`
  font-family: 'Inter', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: ${({ theme }) => theme.textSecondary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;