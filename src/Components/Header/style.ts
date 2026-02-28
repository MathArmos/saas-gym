import styled from 'styled-components';

export const TopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: ${({ theme }) => theme.cardBg};
  border-radius: 12px;
  padding: 0 24px;
  height: 64px;
  flex-shrink: 0;
  box-shadow: ${({ theme }) => theme.shadowSoft};
`;

export const PageTitle = styled.h1`
  font-family: 'Inter', sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin: 0;
  white-space: nowrap;
`;

export const TopBarRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.outerBg};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 10px;
  padding: 8px 14px;
  width: 240px;
  transition: border-color 0.15s ease;

  &:focus-within {
    border-color: ${({ theme }) => theme.textSecondary};
  }

  svg {
    color: ${({ theme }) => theme.textMuted};
    flex-shrink: 0;
  }
`;

export const SearchInput = styled.input`
  border: none;
  background: transparent;
  outline: none;
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  color: ${({ theme }) => theme.text};
  width: 100%;

  &::placeholder {
    color: ${({ theme }) => theme.textMuted};
  }
`;

export const NotificationButton = styled.button`
  position: relative;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 10px;
  background: ${({ theme }) => theme.outerBg};
  border: 1px solid ${({ theme }) => theme.border};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${({ theme }) => theme.textSecondary};
  transition: background 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.border};
    color: ${({ theme }) => theme.text};
  }
`;

export const NotificationDot = styled.span`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 7px;
  height: 7px;
  background: ${({ theme }) => theme.error};
  border-radius: 50%;
  border: 1.5px solid ${({ theme }) => theme.cardBg};
`;

export const HeaderUserAvatar = styled.div`
  width: 40px;
  height: 40px;
  min-width: 40px;
  background: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.textInverse};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Inter', sans-serif;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
`;
