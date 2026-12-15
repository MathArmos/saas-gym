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
  PopupButton,
  FormField,
  FormLabel,
  FormInput,
  ErrorMessage
} from '../../uikit';
import { validarCampoObrigatorio, validarValorPositivo } from '../../utils/validations';
import type { ValidationError } from '../../utils/validations';
import { useData } from '../../hooks/useData';

import '@fontsource/poppins/500.css';
import '@fontsource/poppins/300.css';

interface Plano {
  id?: string;         // Opcional - gerado pelo backend
  nome: string;
  descricao: string;
  valorCentavos: string;
  intervalo: string;
  diasTeste: string;
  ativo?: string;      // Opcional - gerado pelo backend
  categoria: string;
  modalityId?: string; // Opcional - usado internamente
}

interface GerenciarPlanosProps {
  onSalvar: (plano: Plano) => void;
}

const GerenciarPlanos: React.FC<GerenciarPlanosProps> = ({ onSalvar }) => {
  const { modalities } = useData();
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Estados para cada campo do formulário
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [valorCentavos, setValorCentavos] = useState('');
  const [intervalo, setIntervalo] = useState('');
  const [diasTeste, setDiasTeste] = useState('');
  const [categoria, setCategoria] = useState('');
  const [modalityId, setModalityId] = useState('');
  
  // Estados de erro
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleOpenPopup = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    limparFormulario();
  };

  const limparFormulario = () => {
    setNome('');
    setDescricao('');
    setValorCentavos('');
    setIntervalo('');
    setDiasTeste('');
    setCategoria('');
    setModalityId('');
  };

  const validarFormulario = (): boolean => {
    const novosErros: ValidationError = {};

    // Nome
    if (!validarCampoObrigatorio(nome, 3)) {
      novosErros.nome = 'Nome deve ter no mínimo 3 caracteres';
    }

    // Valor
    if (!validarCampoObrigatorio(valorCentavos)) {
      novosErros.valorCentavos = 'Valor é obrigatório';
    } else if (!validarValorPositivo(valorCentavos)) {
      novosErros.valorCentavos = 'Valor deve ser um número positivo';
    }

    // Intervalo
    if (!validarCampoObrigatorio(intervalo)) {
      novosErros.intervalo = 'Intervalo é obrigatório';
    }

    // Modalidade
    if (!modalityId) {
      novosErros.categoria = 'Selecione uma modalidade';
    }

    setErrors(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleSave = () => {
    if (!validarFormulario()) {
      alert('Por favor, corrija os erros no formulário!');
      return;
    }

    // Cria o objeto do plano
    const selectedModality = modalities.find(m => m.id === modalityId);
    const novoPlano: Plano = {
      nome,
      descricao,
      valorCentavos,
      intervalo,
      diasTeste,
      categoria: selectedModality?.name || categoria,
      modalityId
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
        $isOpen={isPopupOpen}
        onClick={handleClosePopup}
      >
        <PopupContainer 
          $size="medium" 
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

            <FormField>
              <FormLabel>Nome do Plano *</FormLabel>
              <FormInput
                type="text" 
                placeholder="Digite o nome do plano"
                value={nome}
                onChange={(e) => {
                  setNome(e.target.value);
                  if (errors.nome) setErrors({ ...errors, nome: '' });
                }}
                $hasError={!!errors.nome}
              />
              {errors.nome && <ErrorMessage>{errors.nome}</ErrorMessage>}
            </FormField>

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

            <FormField>
              <FormLabel>Valor em centavos *</FormLabel>
              <FormInput
                type="text" 
                placeholder="9900 (equivale a R$ 99,00)"
                value={valorCentavos}
                onChange={(e) => {
                  setValorCentavos(e.target.value.replace(/\D/g, ''));
                  if (errors.valorCentavos) setErrors({ ...errors, valorCentavos: '' });
                }}
                $hasError={!!errors.valorCentavos}
              />
              {errors.valorCentavos && <ErrorMessage>{errors.valorCentavos}</ErrorMessage>}
            </FormField>

            <FormField>
              <FormLabel>Intervalo *</FormLabel>
              <FormInput
                type="text" 
                placeholder="Mensal, Semestral, Anual ou Consultoria"
                value={intervalo}
                onChange={(e) => {
                  setIntervalo(e.target.value);
                  if (errors.intervalo) setErrors({ ...errors, intervalo: '' });
                }}
                $hasError={!!errors.intervalo}
              />
              {errors.intervalo && <ErrorMessage>{errors.intervalo}</ErrorMessage>}
            </FormField>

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

            <FormField>
              <FormLabel>Modalidade *</FormLabel>
              <select
                value={modalityId}
                onChange={(e) => {
                  setModalityId(e.target.value);
                  setCategoria(e.target.options[e.target.selectedIndex]?.text || '');
                  if (errors.categoria) setErrors({ ...errors, categoria: '' });
                }}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '6px',
                  border: errors.categoria ? '1px solid #ef4444' : '1px solid #ddd',
                  fontSize: '14px'
                }}
              >
                <option value="">Selecione uma modalidade...</option>
                {modalities
                  .filter(m => m.isActive)
                  .map(m => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))
                }
              </select>
              {errors.categoria && <ErrorMessage>{errors.categoria}</ErrorMessage>}
            </FormField>
          </PopupBody>

          <PopupFooter>
            <PopupButton $variant="secondary" onClick={handleClosePopup}>
              Cancelar
            </PopupButton>
            <PopupButton $variant="primary" onClick={handleSave}>
              Salvar
            </PopupButton>
          </PopupFooter>
        </PopupContainer>
      </PopupOverlay>
    </>
  );
};

export default GerenciarPlanos;