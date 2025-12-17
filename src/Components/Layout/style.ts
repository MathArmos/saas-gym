import styled from "styled-components";

export const LayoutContainer = styled.div`
  display: flex;
  width: 100%;
  height: 100vh;
  background-color: ${({ theme }) => theme.outerBg};
`;

export const ContentArea = styled.div`
  flex: 1;
  padding: 32px;
  background-color: ${({theme}) => theme.outerBg};
  overflow-y: auto;
  
  /* Esconde a scrollbar mas mantém a funcionalidade */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */
  
  &::-webkit-scrollbar {
    display: none; /* Chrome/Safari/Opera */
  }
`;
