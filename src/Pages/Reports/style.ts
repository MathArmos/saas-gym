import styled from 'styled-components';

export const ReportsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

export const ReportCard = styled.div`
  background: ${props => props.theme.cardBg};
  border: 1px solid ${props => props.theme.border};
  border-radius: 12px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${props => props.theme.shadow};
    border-color: ${props => props.theme.accent};
  }
`;

export const ReportIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${props => props.theme.accent}20;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;

  svg {
    font-size: 24px;
    color: ${props => props.theme.accent};
  }
`;

export const ReportTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: ${props => props.theme.text};
  margin: 0 0 8px 0;
`;

export const ReportDescription = styled.p`
  font-size: 14px;
  color: ${props => props.theme.text};
  opacity: 0.7;
  margin: 0;
  line-height: 1.5;
`;

export const FiltersSection = styled.div`
  background: ${props => props.theme.cardBg};
  border: 1px solid ${props => props.theme.border};
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
`;

export const FiltersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;

export const InfoMessage = styled.div`
  background: ${props => props.theme.accent}15;
  border: 1px solid ${props => props.theme.accent}40;
  border-radius: 8px;
  padding: 16px;
  margin-top: 24px;
  display: flex;
  align-items: center;
  gap: 12px;

  svg {
    font-size: 20px;
    color: ${props => props.theme.accent};
    flex-shrink: 0;
  }

  p {
    margin: 0;
    font-size: 14px;
    color: ${props => props.theme.text};
    line-height: 1.5;
  }
`;
