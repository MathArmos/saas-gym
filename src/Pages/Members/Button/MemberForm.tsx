import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import {
  validarCPF,
  validarEmail,
  validarTelefone,
  formatarCPF,
  formatarTelefone,
  validarCampoObrigatorio,
  validarCartaoCredito,
  validarCVV,
  formatarCartao,
  validarDataExpiracao,
  validarCEP,
  formatarCEP
} from '../../../utils/validations';
import type { ValidationError } from '../../../utils/validations';
import { FormField, FormLabel, FormInput, FormSelect, ErrorMessage } from '../../../uikit';

// Styled components para seção de cartão
const CreditCardSection = styled.div`
  margin-top: 24px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
`;

const SectionTitle = styled.h4`
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  font-family: 'Poppins', sans-serif;
`;

const CardRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const AddressRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 12px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

interface CreditCardInfo {
  holderName: string;
  number: string;
  expiryMonth: string;
  expiryYear: string;
  ccv: string;
}

interface Member {
  id: string;
  idTurnstile: string;
  idPlan: string;
  name: string;
  cpf: string;
  cep?: string;
  neighborhood?: string;
  street?: string;
  number?: string;
  dataBirth: string;
  gender: string;
  phone: string;
  email: string;
  registrationDate: string;
  status: string;
  paymentMethod: string;
  creditCard?: CreditCardInfo;
}

interface Plano {
  id: string;
  nome: string;
  valorCentavos: string;
  intervalo: string;
  ativo?: string;
}

interface MemberFormProps {
  initialData?: Member | null;
  onSubmit: (data: Member) => void;
  onCancel: () => void;
  submitLabel?: string;
  isEdit?: boolean;
  planos?: Plano[]; // Planos passados via props do DataContext
}

const MemberForm: React.FC<MemberFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = 'Salvar',
  isEdit = false,
  planos = []
}) => {
  // Filtra apenas planos ativos
  const planosDisponiveis = planos.filter((p) => p.ativo === 'true');
  const loadingPlanos = false; // Planos já vêm carregados via props

  // Estados do formulário consolidados em um único objeto para evitar cascata de re-renders
  const [form, setForm] = useState({
    id: '',
    idTurnstile: '',
    idPlan: '',
    name: '',
    cpf: '',
    cep: '',
    neighborhood: '',
    street: '',
    number: '',
    dataBirth: '',
    gender: '',
    phone: '',
    email: '',
    registrationDate: '',
    status: '',
    paymentMethod: '',
    cardHolderName: '',
    cardNumber: '',
    cardExpiryMonth: '',
    cardExpiryYear: '',
    cardCvv: '',
  });

  const setField = <K extends keyof typeof form>(key: K, value: typeof form[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const {
    id, idTurnstile, idPlan, name, cpf, cep, neighborhood, street, number,
    dataBirth, gender, phone, email, registrationDate, status, paymentMethod,
    cardHolderName, cardNumber, cardExpiryMonth, cardExpiryYear, cardCvv,
  } = form;

  // Estados de erro
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Verifica se há planos disponíveis ao abrir o modal
  useEffect(() => {
    if (planosDisponiveis.length === 0 && !isEdit) {
      alert('⚠️ Nenhum plano cadastrado! Por favor, crie um plano primeiro.');
      onCancel();
    }
  }, [planosDisponiveis.length, isEdit, onCancel]);

  // Preenche campos se for edição — um único setForm evita cascata de re-renders
  useEffect(() => {
    if (initialData) {
      setForm({
        id: initialData.id || '',
        idTurnstile: initialData.idTurnstile || '',
        idPlan: initialData.idPlan || '',
        name: initialData.name || '',
        cpf: initialData.cpf || '',
        cep: initialData.cep || '',
        neighborhood: initialData.neighborhood || '',
        street: initialData.street || '',
        number: initialData.number || '',
        dataBirth: initialData.dataBirth || '',
        gender: initialData.gender || '',
        phone: initialData.phone || '',
        email: initialData.email || '',
        registrationDate: initialData.registrationDate || '',
        status: initialData.status || '',
        paymentMethod: initialData.paymentMethod || '',
        cardHolderName: initialData.creditCard?.holderName || '',
        cardNumber: initialData.creditCard?.number || '',
        cardExpiryMonth: initialData.creditCard?.expiryMonth || '',
        cardExpiryYear: initialData.creditCard?.expiryYear || '',
        cardCvv: initialData.creditCard?.ccv || '',
      });
    }
  }, [initialData]);

  const validarFormulario = (): boolean => {
    const novosErros: ValidationError = {};

    // Nome
    if (!validarCampoObrigatorio(name, 3)) {
      novosErros.name = 'Nome deve ter no mínimo 3 caracteres';
    }

    // CPF
    if (!validarCampoObrigatorio(cpf)) {
      novosErros.cpf = 'CPF é obrigatório';
    } else if (!validarCPF(cpf)) {
      novosErros.cpf = 'CPF inválido. Deve ter 11 dígitos';
    }

    // Plano
    if (!validarCampoObrigatorio(idPlan)) {
      novosErros.idPlan = 'Selecione um plano';
    }

    // Data de Nascimento
    if (!validarCampoObrigatorio(dataBirth)) {
      novosErros.dataBirth = 'Data de nascimento é obrigatória';
    }

    // Telefone
    if (!validarCampoObrigatorio(phone)) {
      novosErros.phone = 'Telefone é obrigatório';
    } else if (!validarTelefone(phone)) {
      novosErros.phone = 'Telefone inválido. Deve ter 10 ou 11 dígitos';
    }

    // Email
    if (!validarCampoObrigatorio(email)) {
      novosErros.email = 'Email é obrigatório';
    } else if (!validarEmail(email)) {
      novosErros.email = 'Email inválido. Deve conter @ e domínio';
    }

    // Método de Pagamento
    if (!validarCampoObrigatorio(paymentMethod)) {
      novosErros.paymentMethod = 'Selecione um método de pagamento';
    }

    // Validações específicas para cartão de crédito
    if (paymentMethod === 'cartao') {
      // CEP obrigatório para cartão
      if (!validarCampoObrigatorio(cep)) {
        novosErros.cep = 'CEP é obrigatório para pagamento com cartão';
      } else if (!validarCEP(cep)) {
        novosErros.cep = 'CEP inválido. Deve ter 8 dígitos';
      }

      // Número do endereço obrigatório para cartão
      if (!validarCampoObrigatorio(number)) {
        novosErros.number = 'Número é obrigatório para pagamento com cartão';
      }

      // Nome no cartão
      if (!validarCampoObrigatorio(cardHolderName, 3)) {
        novosErros.cardHolderName = 'Nome no cartão é obrigatório';
      }

      // Número do cartão
      if (!validarCampoObrigatorio(cardNumber)) {
        novosErros.cardNumber = 'Número do cartão é obrigatório';
      } else if (!validarCartaoCredito(cardNumber)) {
        novosErros.cardNumber = 'Número do cartão inválido';
      }

      // Data de expiração
      if (!cardExpiryMonth || !cardExpiryYear) {
        novosErros.cardExpiry = 'Data de expiração é obrigatória';
      } else if (!validarDataExpiracao(cardExpiryMonth, cardExpiryYear)) {
        novosErros.cardExpiry = 'Cartão expirado ou data inválida';
      }

      // CVV
      if (!validarCampoObrigatorio(cardCvv)) {
        novosErros.cardCvv = 'CVV é obrigatório';
      } else if (!validarCVV(cardCvv)) {
        novosErros.cardCvv = 'CVV inválido. Deve ter 3 ou 4 dígitos';
      }
    }

    setErrors(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validarFormulario()) {
      alert('Por favor, corrija os erros no formulário!');
      return;
    }

    const memberData: Member = {
      id,
      idTurnstile,
      idPlan,
      name,
      cpf,
      cep,
      neighborhood,
      street,
      number,
      dataBirth,
      gender,
      phone,
      email,
      registrationDate,
      status,
      paymentMethod,
    };

    // Se for cartão de crédito, inclui os dados do cartão
    if (paymentMethod === 'cartao') {
      memberData.creditCard = {
        holderName: cardHolderName,
        number: cardNumber.replace(/\s/g, ''),
        expiryMonth: cardExpiryMonth,
        expiryYear: cardExpiryYear,
        ccv: cardCvv,
      };
    }

    onSubmit(memberData);
  };
  
  const handleCPFChange = (value: string) => {
    setField('cpf', formatarCPF(value));
    if (errors.cpf) {
      setErrors({ ...errors, cpf: '' });
    }
  };

  const handlePhoneChange = (value: string) => {
    setField('phone', formatarTelefone(value));
    if (errors.phone) {
      setErrors({ ...errors, phone: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <p style={{ marginBottom: '16px', color: '#666' }}>
        {isEdit ? 'Edite os dados do membro.' : 'Preencha os dados do novo membro.'}
      </p>

      {/* ID - Somente exibe em modo de edição */}
      {isEdit && (
        <FormField>
          <FormLabel>ID</FormLabel>
          <FormInput
            type="text"
            value={id}
            disabled={true}
            style={{ backgroundColor: '#f5f5f5', color: '#666' }}
          />
        </FormField>
      )}

      {/* SELECT DE PLANO */}
      <FormField>
        <FormLabel>Plano * {loadingPlanos && '(Carregando...)'}</FormLabel>
        <FormSelect
          value={idPlan}
          onChange={(e) => {
            setField('idPlan', e.target.value);
            if (errors.idPlan) setErrors({ ...errors, idPlan: '' });
          }}
          disabled={loadingPlanos}
          $hasError={!!errors.idPlan}
        >
          <option value="">Selecione um plano</option>
          {planosDisponiveis.map((plano) => (
            <option key={plano.id} value={plano.id}>
              {plano.nome} - R$ {(parseInt(plano.valorCentavos) / 100).toFixed(2)} / {plano.intervalo}
            </option>
          ))}
        </FormSelect>
        {errors.idPlan && <ErrorMessage>{errors.idPlan}</ErrorMessage>}
        {planosDisponiveis.length === 0 && !loadingPlanos && (
          <ErrorMessage>⚠️ Nenhum plano disponível. Crie um plano primeiro!</ErrorMessage>
        )}
      </FormField>

      {/* Nome */}
      <FormField>
        <FormLabel>Nome Completo *</FormLabel>
        <FormInput
          type="text" 
          placeholder="Digite o nome completo"
          value={name}
          onChange={(e) => {
            setField('name', e.target.value);
            if (errors.name) setErrors({ ...errors, name: '' });
          }}
          $hasError={!!errors.name}
        />
        {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
      </FormField>

      {/* CPF */}
      <FormField>
        <FormLabel>CPF *</FormLabel>
        <FormInput
          type="text" 
          placeholder="000.000.000-00"
          value={cpf}
          onChange={(e) => handleCPFChange(e.target.value)}
          maxLength={14}
          $hasError={!!errors.cpf}
        />
        {errors.cpf && <ErrorMessage>{errors.cpf}</ErrorMessage>}
      </FormField>

      {/* ID Catraca */}
      <div style={{ marginTop: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
          ID Catraca
        </label>
        <input 
          type="text" 
          placeholder="ID da catraca"
          value={idTurnstile}
          onChange={(e) => setField('idTurnstile', e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ddd',
            fontSize: '14px'
          }}
        />
      </div>

      {/* Telefone */}
      <FormField>
        <FormLabel>Telefone *</FormLabel>
        <FormInput
          type="text" 
          placeholder="(00) 00000-0000"
          value={phone}
          onChange={(e) => handlePhoneChange(e.target.value)}
          maxLength={15}
          $hasError={!!errors.phone}
        />
        {errors.phone && <ErrorMessage>{errors.phone}</ErrorMessage>}
      </FormField>

      {/* Email */}
      <FormField>
        <FormLabel>Email *</FormLabel>
        <FormInput
          type="email" 
          placeholder="email@exemplo.com"
          value={email}
          onChange={(e) => {
            setField('email', e.target.value);
            if (errors.email) setErrors({ ...errors, email: '' });
          }}
          $hasError={!!errors.email}
        />
        {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
      </FormField>

      {/* Status */}
      <div style={{ marginTop: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
          Status
        </label>
        <select
          value={status}
          onChange={(e) => setField('status', e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ddd',
            fontSize: '14px'
          }}
        >
          <option value="">Selecione</option>
          <option value="ativo">Ativo</option>
          <option value="inativo">Inativo</option>
          <option value="arquivado">Arquivado</option>
        </select>
      </div>

      {/* Data de Nascimento */}
      <FormField>
        <FormLabel>Data de Nascimento *</FormLabel>
        <FormInput
          type="date"
          value={dataBirth}
          onChange={(e) => {
            setField('dataBirth', e.target.value);
            if (errors.dataBirth) setErrors({ ...errors, dataBirth: '' });
          }}
          $hasError={!!errors.dataBirth}
        />
        {errors.dataBirth && <ErrorMessage>{errors.dataBirth}</ErrorMessage>}
      </FormField>

      {/* CEP */}
      <FormField>
        <FormLabel>CEP {paymentMethod === 'cartao' && '*'}</FormLabel>
        <FormInput
          type="text"
          placeholder="00000-000"
          value={cep}
          onChange={(e) => {
            setField('cep', formatarCEP(e.target.value));
            if (errors.cep) setErrors({ ...errors, cep: '' });
          }}
          maxLength={9}
          $hasError={!!errors.cep}
        />
        {errors.cep && <ErrorMessage>{errors.cep}</ErrorMessage>}
      </FormField>

      {/* Endereço (para cartão de crédito) */}
      {paymentMethod === 'cartao' && (
        <AddressRow>
          <FormField>
            <FormLabel>Endereço</FormLabel>
            <FormInput
              type="text"
              placeholder="Rua, Avenida..."
              value={street}
              onChange={(e) => setField('street', e.target.value)}
            />
          </FormField>
          <FormField>
            <FormLabel>Número *</FormLabel>
            <FormInput
              type="text"
              placeholder="123"
              value={number}
              onChange={(e) => {
                setField('number', e.target.value);
                if (errors.number) setErrors({ ...errors, number: '' });
              }}
              $hasError={!!errors.number}
            />
            {errors.number && <ErrorMessage>{errors.number}</ErrorMessage>}
          </FormField>
        </AddressRow>
      )}

      {/* Método de Pagamento */}
      <FormField>
        <FormLabel>Método de Pagamento *</FormLabel>
        <FormSelect
          value={paymentMethod}
          onChange={(e) => {
            setField('paymentMethod', e.target.value);
            if (errors.paymentMethod) setErrors({ ...errors, paymentMethod: '' });
          }}
          $hasError={!!errors.paymentMethod}
        >
          <option value="">Selecione</option>
          <option value="pix">PIX</option>
          <option value="boleto">Boleto</option>
          <option value="cartao">Cartão de Crédito</option>
        </FormSelect>
        {errors.paymentMethod && <ErrorMessage>{errors.paymentMethod}</ErrorMessage>}
      </FormField>

      {/* Seção de Cartão de Crédito */}
      {paymentMethod === 'cartao' && (
        <CreditCardSection>
          <SectionTitle>💳 Dados do Cartão</SectionTitle>

          <FormField>
            <FormLabel>Nome no Cartão *</FormLabel>
            <FormInput
              type="text"
              placeholder="NOME COMO ESTÁ NO CARTÃO"
              value={cardHolderName}
              onChange={(e) => {
                setField('cardHolderName', e.target.value.toUpperCase());
                if (errors.cardHolderName) setErrors({ ...errors, cardHolderName: '' });
              }}
              $hasError={!!errors.cardHolderName}
            />
            {errors.cardHolderName && <ErrorMessage>{errors.cardHolderName}</ErrorMessage>}
          </FormField>

          <FormField>
            <FormLabel>Número do Cartão *</FormLabel>
            <FormInput
              type="text"
              placeholder="0000 0000 0000 0000"
              value={cardNumber}
              onChange={(e) => {
                setField('cardNumber', formatarCartao(e.target.value));
                if (errors.cardNumber) setErrors({ ...errors, cardNumber: '' });
              }}
              maxLength={19}
              $hasError={!!errors.cardNumber}
            />
            {errors.cardNumber && <ErrorMessage>{errors.cardNumber}</ErrorMessage>}
          </FormField>

          <CardRow>
            <FormField>
              <FormLabel>Mês *</FormLabel>
              <FormSelect
                value={cardExpiryMonth}
                onChange={(e) => {
                  setField('cardExpiryMonth', e.target.value);
                  if (errors.cardExpiry) setErrors({ ...errors, cardExpiry: '' });
                }}
                $hasError={!!errors.cardExpiry}
              >
                <option value="">Mês</option>
                {Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')).map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </FormSelect>
            </FormField>

            <FormField>
              <FormLabel>Ano *</FormLabel>
              <FormSelect
                value={cardExpiryYear}
                onChange={(e) => {
                  setField('cardExpiryYear', e.target.value);
                  if (errors.cardExpiry) setErrors({ ...errors, cardExpiry: '' });
                }}
                $hasError={!!errors.cardExpiry}
              >
                <option value="">Ano</option>
                {Array.from({ length: 10 }, (_, i) => String(new Date().getFullYear() + i)).map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </FormSelect>
              {errors.cardExpiry && <ErrorMessage>{errors.cardExpiry}</ErrorMessage>}
            </FormField>

            <FormField>
              <FormLabel>CVV *</FormLabel>
              <FormInput
                type="text"
                placeholder="000"
                value={cardCvv}
                onChange={(e) => {
                  setField('cardCvv', e.target.value.replace(/\D/g, '').slice(0, 4));
                  if (errors.cardCvv) setErrors({ ...errors, cardCvv: '' });
                }}
                maxLength={4}
                $hasError={!!errors.cardCvv}
              />
              {errors.cardCvv && <ErrorMessage>{errors.cardCvv}</ErrorMessage>}
            </FormField>
          </CardRow>
        </CreditCardSection>
      )}

      {/* Botões */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'flex-end', 
        gap: '12px', 
        marginTop: '24px',
        paddingTop: '16px',
        borderTop: '1px solid #e0e0e0'
      }}>
        <button
          type="button"
          onClick={onCancel}
          style={{
            padding: '10px 24px',
            fontSize: '14px',
            fontWeight: '600',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer',
            backgroundColor: '#f5f5f5',
            color: '#333'
          }}
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={planosDisponiveis.length === 0}
          style={{
            padding: '10px 24px',
            fontSize: '14px',
            fontWeight: '600',
            borderRadius: '6px',
            border: 'none',
            cursor: planosDisponiveis.length === 0 ? 'not-allowed' : 'pointer',
            backgroundColor: planosDisponiveis.length === 0 ? '#cccccc' : '#007bff',
            color: '#ffffff',
            opacity: planosDisponiveis.length === 0 ? 0.6 : 1
          }}
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
};

export default MemberForm;