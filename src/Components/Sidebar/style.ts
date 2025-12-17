import styled from 'styled-components';

export const SideBarContainer = styled.div`
  width: 260px;
  background: ${({ theme }) => 
    theme.name === 'dark' 
      ? 'linear-gradient(180deg, #1A1919 0%, #1A1919 100%)'
      : 'linear-gradient(180deg, #FFFFFF 0%, #F9FAFB 100%)'
  };
  color: ${({ theme }) => theme.text};
  padding: 20px;
  box-shadow: ${({ theme }) => theme.shadow};
  height: 100vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  border-right: 1px solid ${({ theme }) => theme.border};
  
  /* Esconde a scrollbar mas mantém a funcionalidade */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */
  
  &::-webkit-scrollbar {
    display: none; /* Chrome/Safari/Opera */
  }
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 20px;
  margin-bottom: 20px;

  .logo-icon {
    width: 40px;
    height: 40px;
    background: ${({ theme }) => 
      theme.name === 'dark' ? '#7C3AED' : '#8B5CF6'
    };
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    box-shadow: ${({ theme }) => theme.shadowSoft};
  }

  .logo-text {
    font-family: 'Inter', sans-serif;
    color: ${({ theme }) => theme.text};
    font-size: 20px;
    font-weight: 600;
    margin-left: 10px;
    color: #333;
    letter-spacing: 1px
  }
`;

export const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 12px;
  flex: 1;
`;

export const ThemeToggleContainer = styled.div`
  padding: 20px 12px 0;
  border-top: 1px solid ${({ theme }) => 
    theme.name === 'dark' 
      ? 'rgba(255, 255, 255, 0.1)' 
      : 'rgba(0, 0, 0, 0.1)'
  };
  margin-top: auto;
`;