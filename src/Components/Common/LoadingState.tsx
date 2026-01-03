import React from 'react';
import { MainContent, TitlePage } from '../../uikit';

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ 
  message = 'Carregando...' 
}) => {
  return (
    <MainContent>
      <TitlePage>{message}</TitlePage>
    </MainContent>
  );
};
