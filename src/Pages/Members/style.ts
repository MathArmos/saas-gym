import styled from "styled-components";

export const TableRow = styled.div<{ columns?: string }>`
  display: grid;
  grid-template-columns: ${({ columns }) => columns || '2fr 1fr 1fr auto'};
  gap: 20px;
  padding: 16px;
  border-bottom: 1px solid #e0e0e0;
  align-items: center;
  
  &:hover {
    background-color: #f5f5f5;
    
    .actions {
      opacity: 1;
    }
  }
`;