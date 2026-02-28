import styled from "styled-components";

export const LayoutContainer = styled.div`
  display: flex;
  width: 100%;
  height: 100vh;
  background-color: ${({ theme }) => theme.outerBg};
  padding: 12px;
  gap: 8px;
`;

export const ContentColumn = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow: hidden;
`;

export const ContentArea = styled.div`
  flex: 1;
  padding: 32px;
  background-color: ${({ theme }) => theme.outerBg};
  overflow-y: auto;

  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;
