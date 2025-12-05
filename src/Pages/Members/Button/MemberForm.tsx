import React, { useState, useEffect } from 'react';
import { getPlanos } from '../../../axios';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!id || !name || !cpf || !idPlan || !phone || !email) {
      alert('Preencha todos os campos obrigatórios!');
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

  return (
    <form onSubmit={handleSubmit}>
      <p style={{ marginBottom: '16px', color: '#666' }}>
        {isEdit ? 'Edite os dados do membro.' : 'Preencha os dados do novo membro.'}
      </p>

      {/* ID */}
      <div style={{ marginTop: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
          ID *
        </label>
        <input 
          type="text" 
          placeholder="Número identificador"
          value={id}
          onChange={(e) => setId(e.target.value)}
          disabled={isEdit}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ddd',
            fontSize: '14px',
            backgroundColor: isEdit ? '#f5f5f5' : '#ffffff',
            color: isEdit ? '#999' : '#333'
          }}
        />
      </div>

      {/* SELECT DE PLANO */}
      <div style={{ marginTop: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
          Plano * {loadingPlanos && '(Carregando...)'}
        </label>
        <select
          value={idPlan}
          onChange={(e) => setIdPlan(e.target.value)}
          disabled={loadingPlanos}
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ddd',
            fontSize: '14px',
            backgroundColor: loadingPlanos ? '#f5f5f5' : '#ffffff',
            cursor: loadingPlanos ? 'not-allowed' : 'pointer'
          }}
        >
          <option value="">Selecione um plano</option>
          {planosDisponiveis.map((plano) => (
            <option key={plano.id} value={plano.id}>
              {plano.nome} - R$ {(parseInt(plano.valorCentavos) / 100).toFixed(2)} / {plano.intervalo}
            </option>
          ))}
        </select>
        
        {planosDisponiveis.length === 0 && !loadingPlanos && (
          <p style={{ color: '#dc3545', fontSize: '12px', marginTop: '4px' }}>
            ⚠️ Nenhum plano disponível. Crie um plano primeiro!
          </p>
        )}
      </div>

      {/* Nome */}
      <div style={{ marginTop: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
          Nome Completo *
        </label>
        <input 
          type="text" 
          placeholder="Digite o nome completo"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ddd',
            fontSize: '14px'
          }}
        />
      </div>

      {/* CPF */}
      <div style={{ marginTop: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
          CPF *
        </label>
        <input 
          type="text" 
          placeholder="000.000.000-00"
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ddd',
            fontSize: '14px'
          }}
        />
      </div>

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
      <div style={{ marginTop: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
          Telefone *
        </label>
        <input 
          type="text" 
          placeholder="(00) 00000-0000"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ddd',
            fontSize: '14px'
          }}
        />
      </div>

      {/* Email */}
      <div style={{ marginTop: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
          Email *
        </label>
        <input 
          type="email" 
          placeholder="email@exemplo.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ddd',
            fontSize: '14px'
          }}
        />
      </div>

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
          <option value="Ativo">Ativo</option>
          <option value="Inativo">Inativo</option>
          <option value="Arquivado">Arquivado</option>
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