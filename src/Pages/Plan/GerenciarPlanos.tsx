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
    setId('');
    setNome('');
    setDescricao('');
    setValorCentavos('');
    setIntervalo('');
    setDiasTeste('');
    setAtivo('');
    setCategoria('');
  };

  const validarFormulario = (): boolean => {
    const novosErros: ValidationError = {};

    // ID
    if (!validarCampoObrigatorio(id)) {
      novosErros.id = 'ID é obrigatório';
    }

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

    // Categoria
    if (!validarCampoObrigatorio(categoria)) {
      novosErros.categoria = 'Categoria é obrigatória';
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

            <FormField>
              <FormLabel>Id *</FormLabel>
              <FormInput
                type="text" 
                placeholder="Número identificador"
                value={id}
                onChange={(e) => {
                  setId(e.target.value);
                  if (errors.id) setErrors({ ...errors, id: '' });
                }}
                hasError={!!errors.id}
              />
              {errors.id && <ErrorMessage>{errors.id}</ErrorMessage>}
            </FormField>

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
                hasError={!!errors.nome}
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
                hasError={!!errors.valorCentavos}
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
                hasError={!!errors.intervalo}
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

            <FormField>
              <FormLabel>Categoria *</FormLabel>
              <FormInput
                type="text" 
                placeholder="Musculação, luta..."
                value={categoria}
                onChange={(e) => {
                  setCategoria(e.target.value);
                  if (errors.categoria) setErrors({ ...errors, categoria: '' });
                }}
                hasError={!!errors.categoria}
              />
              {errors.categoria && <ErrorMessage>{errors.categoria}</ErrorMessage>}
            </FormField>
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