import React, { useState } from 'react';
import { Button } from '../../uikit';
import { getPlanos } from '../../axios';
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

interface RegisterProps {
  onSave: (member: Member) => void;
}

const Register: React.FC<RegisterProps> = ({ onSave }) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [planosDisponiveis, setPlanosDisponiveis] = useState<Plano[]>([]);
  const [loadingPlanos, setLoadingPlanos] = useState(false);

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

  const handleOpenPopup = async () => {
    setIsPopupOpen(true);
    await carregarPlanos();
  };

  const carregarPlanos = async () => {
    try {
      setLoadingPlanos(true);
      const planos = await getPlanos();
      
      const planosAtivos = planos.filter((p: Plano) => p.ativo === 'true');
      
      if (planosAtivos.length === 0) {
        alert('⚠️ Nenhum plano cadastrado! Por favor, crie um plano primeiro.');
        setIsPopupOpen(false);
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

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    limparFormulario();
  };

  const limparFormulario = () => {
    setId('');
    setIdTurnstile('');
    setIdPlan('');
    setName('');
    setCpf('');
    setCep('');
    setNeighborhood('');
    setStreet('');
    setNumber('');
    setDataBirth('');
    setGender('');
    setPhone('');
    setEmail('');
    setRegistrationDate('');
    setStatus('');
    setPaymentMethod('');
  };

  const handleSave = () => {
    if (!id || !name || !cpf || !idPlan || !phone || !email) {
      alert('Preencha todos os campos obrigatórios!');
      return;
    }

    const novoMembro: Member = {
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

    onSave(novoMembro);
    setIsPopupOpen(false);
    limparFormulario();
  };

  return (
    <>
      <Button onClick={handleOpenPopup}>
        Cadastrar
      </Button>

      <PopupOverlay isOpen={isPopupOpen} onClick={handleClosePopup}>
        <PopupContainer size="medium" onClick={(e) => e.stopPropagation()}>
          <PopupHeader>
            <PopupTitle>Cadastrar Membro</PopupTitle>
            <PopupCloseButton onClick={handleClosePopup}>×</PopupCloseButton>
          </PopupHeader>

          <PopupBody>
            <p>Preencha os dados do novo membro.</p>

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
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '6px',
                  border: '1px solid #ddd',
                  fontSize: '14px'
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
              <input 
                type="text" 
                placeholder="Ativo, Inativo"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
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
                Id Catraca *
              </label>
              <input 
                type="text" 
                placeholder="Número"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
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
                Data de nascimento
              </label>
              <input 
                type="text" 
                placeholder="01/02/1999"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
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
                Gender
              </label>
              <input 
                type="text" 
                placeholder="Masculino, Feminino"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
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
                Data da matrícula
              </label>
              <input 
                type="text" 
                placeholder="01/02/1998"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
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
                Forma de pagamento
              </label>
              <input 
                type="text" 
                placeholder="Pix, débito, crédito"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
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
            <PopupButton 
              variant="primary" 
              onClick={handleSave}
              disabled={planosDisponiveis.length === 0}
            >
              Salvar
            </PopupButton>
          </PopupFooter>
        </PopupContainer>
      </PopupOverlay>
    </>
  );
};

export default Register;