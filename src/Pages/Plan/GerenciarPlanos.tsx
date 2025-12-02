import React, { useState } from 'react';
import { Button } from '../../uikit';
import {
  PopupOverlay,
  PopupContainer,
  PopupHeader,
  PopupTitle,
  PopupCloseButton,
  PopupBody,
  PopupFooter,
  PopupButton
} from '../../uikit';

import '@fontsource/poppins/500.css';
import '@fontsource/poppins/300.css';

interface Plano {
  id: string;
  nome: string;
  descricao: string;
  valorCentavos: string;
  intervalo: string;
  diasTeste: string;
  ativo: string;
  categoria: string;
}

interface GerenciarPlanosProps {
  onSalvar: (plano: Plano) => void;
}

const GerenciarPlanos: React.FC<GerenciarPlanosProps> = ({ onSalvar }) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  
  // Estados para cada campo do formulário
  const [id, setId] = useState('');
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [valorCentavos, setValorCentavos] = useState('');
  const [intervalo, setIntervalo] = useState('');
  const [diasTeste, setDiasTeste] = useState('');
  const [ativo, setAtivo] = useState('');
  const [categoria, setCategoria] = useState('');

  const handleOpenPopup = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    limparFormulario();
  };

  const limparFormulario = () => {
    setId('');
    setNome('');
    setDescricao('');
    setValorCentavos('');
    setIntervalo('');
    setDiasTeste('');
    setAtivo('');
    setCategoria('');
  };

  const handleSave = () => {
    // Validação básica
    if (!id || !nome || !valorCentavos || !intervalo || !categoria) {
      alert('Preencha todos os campos obrigatórios!');
      return;
    }

    // Cria o objeto do plano
    const novoPlano: Plano = {
      id,
      nome,
      descricao,
      valorCentavos,
      intervalo,
      diasTeste,
      ativo,
      categoria
    };

    // Envia para o componente pai
    onSalvar(novoPlano);
    
    // Fecha o popup e limpa o formulário
    setIsPopupOpen(false);
    limparFormulario();
  };

  return (
    <>
      {/* ✅ USE O BUTTON DO UIKIT */}
      <Button onClick={handleOpenPopup}>
        Gerenciar Planos
      </Button>

      <PopupOverlay 
        isOpen={isPopupOpen} 
        onClick={handleClosePopup}
      >
        <PopupContainer 
          size="medium" 
          onClick={(e) => e.stopPropagation()}
        >
          <PopupHeader>
            <PopupTitle>Gerenciar Planos</PopupTitle>
            <PopupCloseButton onClick={handleClosePopup}>
              ×
            </PopupCloseButton>
          </PopupHeader>

          <PopupBody>
            <p>Aqui você pode gerenciar seus planos.</p>

            <div style={{ marginTop: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
                Id *
              </label>
              <input 
                type="text" 
                placeholder="Número identificador"
                value={id}
                onChange={(e) => setId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '6px',
                  border: '1px solid #ddd',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ marginTop: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
                Nome do Plano: *
              </label>
              <input 
                type="text" 
                placeholder="Digite o nome do plano"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '6px',
                  border: '1px solid #ddd',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ marginTop: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
                Descrição
              </label>
              <input 
                type="text" 
                placeholder="Descrição do produto"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '6px',
                  border: '1px solid #ddd',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ marginTop: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
                Valor em centavos: *
              </label>
              <input 
                type="text" 
                placeholder="9900"
                value={valorCentavos}
                onChange={(e) => setValorCentavos(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '6px',
                  border: '1px solid #ddd',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ marginTop: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
                Intervalo *
              </label>
              <input 
                type="text" 
                placeholder="Mensal, Semestral, Anual ou Consultoria"
                value={intervalo}
                onChange={(e) => setIntervalo(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '6px',
                  border: '1px solid #ddd',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ marginTop: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
                Dias de teste
              </label>
              <input 
                type="text" 
                placeholder="Número de dias"
                value={diasTeste}
                onChange={(e) => setDiasTeste(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '6px',
                  border: '1px solid #ddd',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ marginTop: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
                Ativo
              </label>
              <input 
                type="text" 
                placeholder="Atenção: true ou false"
                value={ativo}
                onChange={(e) => setAtivo(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '6px',
                  border: '1px solid #ddd',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ marginTop: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
                Categoria*
              </label>
              <input 
                type="text" 
                placeholder="Musculação, luta..."
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '6px',
                  border: '1px solid #ddd',
                  fontSize: '14px'
                }}
              />
            </div>
          </PopupBody>

          <PopupFooter>
            <PopupButton variant="secondary" onClick={handleClosePopup}>
              Cancelar
            </PopupButton>
            <PopupButton variant="primary" onClick={handleSave}>
              Salvar
            </PopupButton>
          </PopupFooter>
        </PopupContainer>
      </PopupOverlay>
    </>
  );
};

export default GerenciarPlanos;