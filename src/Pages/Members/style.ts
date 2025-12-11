import styled from 'styled-components';

export const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 20px;
  padding: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  align-items: center;
  transition: background 0.2s ease;
  
  &:hover {
    background-color: ${({ theme }) => theme.moduleBg};
    
    .actions {
      opacity: 1;
    }
  }
`;