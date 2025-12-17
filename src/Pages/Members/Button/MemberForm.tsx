import React, { useState, useEffect } from 'react';
import { getPlanos } from '../../../axios';
import { 
  validarCPF, 
  validarEmail, 
  validarTelefone, 
  formatarCPF, 
  formatarTelefone,
  validarCampoObrigatorio
} from '../../../utils/validations';
import type { ValidationError } from '../../../utils/validations';
import { FormField, FormLabel, FormInput, FormSelect, ErrorMessage } from '../../../uikit';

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
}

const MemberForm: React.FC<MemberFormProps> = ({ 
  initialData, 
  onSubmit,
  onCancel,
  submitLabel = 'Salvar',
  isEdit = false
}) => {
  const [planosDisponiveis, setPlanosDisponiveis] = useState<Plano[]>([]);
  const [loadingPlanos, setLoadingPlanos] = useState(false);

  // Estados do formulário
  const [id, setId] = useState('');
  const [idTurnstile, setIdTurnstile] = useState('');
  const [idPlan, setIdPlan] = useState('');
  const [name, setName] = useState('');
  const [cpf, setCpf] = useState('');
  const [cep, setCep] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [street, setStreet] = useState('');
  const [number, setNumber] = useState('');
  const [dataBirth, setDataBirth] = useState('');
  const [gender, setGender] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [registrationDate, setRegistrationDate] = useState('');
  const [status, setStatus] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  
  // Estados de erro
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Carrega planos
  useEffect(() => {
    carregarPlanos();
  }, []);

  // Preenche campos se for edição
  useEffect(() => {
    if (initialData) {
      setId(initialData.id || '');
      setIdTurnstile(initialData.idTurnstile || '');
      setIdPlan(initialData.idPlan || '');
      setName(initialData.name || '');
      setCpf(initialData.cpf || '');
      setCep(initialData.cep || '');
      setNeighborhood(initialData.neighborhood || '');
      setStreet(initialData.street || '');
      setNumber(initialData.number || '');
      setDataBirth(initialData.dataBirth || '');
      setGender(initialData.gender || '');
      setPhone(initialData.phone || '');
      setEmail(initialData.email || '');
      setRegistrationDate(initialData.registrationDate || '');
      setStatus(initialData.status || '');
      setPaymentMethod(initialData.paymentMethod || '');
    }
  }, [initialData]);

  const carregarPlanos = async () => {
    try {
      setLoadingPlanos(true);
      const planos = await getPlanos();
      const planosAtivos = planos.filter((p: Plano) => p.ativo === 'true');
      
      if (planosAtivos.length === 0 && !isEdit) {
        alert('⚠️ Nenhum plano cadastrado! Por favor, crie um plano primeiro.');
        onCancel();
        return;
      }
      
      setPlanosDisponiveis(planosAtivos);
    } catch (error) {
      console.error('Erro ao carregar planos:', error);
      alert('Erro ao carregar planos disponíveis!');
    } finally {
      setLoadingPlanos(false);
    }
  };

  const validarFormulario = (): boolean => {
    const novosErros: ValidationError = {};

    // ID
    if (!validarCampoObrigatorio(id)) {
      novosErros.id = 'ID é obrigatório';
    }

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

    onSubmit(memberData);
  };
  
  const handleCPFChange = (value: string) => {
    setCpf(formatarCPF(value));
    if (errors.cpf) {
      setErrors({ ...errors, cpf: '' });
    }
  };
  
  const handlePhoneChange = (value: string) => {
    setPhone(formatarTelefone(value));
    if (errors.phone) {
      setErrors({ ...errors, phone: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <p style={{ marginBottom: '16px', color: '#666' }}>
        {isEdit ? 'Edite os dados do membro.' : 'Preencha os dados do novo membro.'}
      </p>

      {/* ID */}
      <FormField>
        <FormLabel>ID *</FormLabel>
        <FormInput
          type="text" 
          placeholder="Número identificador"
          value={id}
          onChange={(e) => {
            setId(e.target.value);
            if (errors.id) setErrors({ ...errors, id: '' });
          }}
          disabled={isEdit}
          hasError={!!errors.id}
        />
        {errors.id && <ErrorMessage>{errors.id}</ErrorMessage>}
      </FormField>

      {/* SELECT DE PLANO */}
      <FormField>
        <FormLabel>Plano * {loadingPlanos && '(Carregando...)'}</FormLabel>
        <FormSelect
          value={idPlan}
          onChange={(e) => {
            setIdPlan(e.target.value);
            if (errors.idPlan) setErrors({ ...errors, idPlan: '' });
          }}
          disabled={loadingPlanos}
          hasError={!!errors.idPlan}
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
            setName(e.target.value);
            if (errors.name) setErrors({ ...errors, name: '' });
          }}
          hasError={!!errors.name}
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
          hasError={!!errors.cpf}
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
          onChange={(e) => setIdTurnstile(e.target.value)}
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
          hasError={!!errors.phone}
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
            setEmail(e.target.value);
            if (errors.email) setErrors({ ...errors, email: '' });
          }}
          hasError={!!errors.email}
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
          onChange={(e) => setStatus(e.target.value)}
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
      <div style={{ marginTop: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
          Data de Nascimento
        </label>
        <input 
          type="date" 
          value={dataBirth}
          onChange={(e) => setDataBirth(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ddd',
            fontSize: '14px'
          }}
        />
      </div>

      {/* CEP */}
      <div style={{ marginTop: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
          CEP
        </label>
        <input 
          type="text" 
          placeholder="00000-000"
          value={cep}
          onChange={(e) => setCep(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ddd',
            fontSize: '14px'
          }}
        />
      </div>

      {/* Método de Pagamento */}
      <div style={{ marginTop: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
          Método de Pagamento
        </label>
        <input 
          type="text" 
          placeholder="Cartão, Dinheiro, PIX"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ddd',
            fontSize: '14px'
          }}
        />
      </div>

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