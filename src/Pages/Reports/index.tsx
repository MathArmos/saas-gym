import React, { useState } from 'react';
import { MainContent, TitlePage, Container, Button, FormField, FormLabel, FormInput } from '../../uikit';
import { FiFileText, FiDollarSign, FiUsers, FiCalendar, FiDownload } from 'react-icons/fi';
import {
  ReportsGrid,
  ReportCard,
  ReportIcon,
  ReportTitle,
  ReportDescription,
  FiltersSection,
  FiltersGrid,
  InfoMessage
} from './style';

const Reports: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');

  const reports = [
    {
      id: 'financeiro',
      title: 'Relatório Financeiro',
      description: 'Receitas, despesas e inadimplência do período selecionado',
      icon: <FiDollarSign />
    },
    {
      id: 'membros',
      title: 'Relatório de Membros',
      description: 'Lista completa de membros ativos, inativos e por plano',
      icon: <FiUsers />
    },
    {
      id: 'pagamentos',
      title: 'Relatório de Pagamentos',
      description: 'Histórico de pagamentos, pendências e cobranças',
      icon: <FiFileText />
    },
    {
      id: 'frequencia',
      title: 'Relatório de Frequência',
      description: 'Frequência de treinos e presença dos membros',
      icon: <FiCalendar />
    }
  ];

  return (
    <MainContent>
      <TitlePage>Relatórios</TitlePage>

      <Container>
        <ReportsGrid>
          {reports.map(report => (
            <ReportCard
              key={report.id}
              onClick={() => setSelectedReport(report.id)}
              style={{
                borderColor: selectedReport === report.id ? '#A78BFA' : undefined
              }}
            >
              <ReportIcon>{report.icon}</ReportIcon>
              <ReportTitle>{report.title}</ReportTitle>
              <ReportDescription>{report.description}</ReportDescription>
            </ReportCard>
          ))}
        </ReportsGrid>

        <FiltersSection>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: '600' }}>
            Filtros
          </h3>
          <FiltersGrid>
            <FormField>
              <FormLabel>Data Inicial</FormLabel>
              <FormInput
                type="date"
                value={dataInicio}
                onChange={(e) => setDataInicio(e.target.value)}
              />
            </FormField>

            <FormField>
              <FormLabel>Data Final</FormLabel>
              <FormInput
                type="date"
                value={dataFim}
                onChange={(e) => setDataFim(e.target.value)}
              />
            </FormField>
          </FiltersGrid>

          <Button
            disabled
            style={{ opacity: 0.5, cursor: 'not-allowed' }}
          >
            <FiDownload style={{ marginRight: '8px' }} />
            Gerar Relatório
          </Button>
        </FiltersSection>

        <InfoMessage>
          <FiFileText />
          <p>
            <strong>Funcionalidade em desenvolvimento:</strong> A geração de relatórios estará disponível após a integração com o backend. 
            Você poderá exportar dados em Excel e PDF com filtros personalizados por período.
          </p>
        </InfoMessage>
      </Container>
    </MainContent>
  );
};

export default Reports;
