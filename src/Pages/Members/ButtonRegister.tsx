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

interface RegisterProps {
  onSave: (member: Member) => void;
}

const Register: React.FC<RegisterProps> = ({ onSave }) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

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

  const handleOpenPopup = () => {
    setIsPopupOpen(true);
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
    if (!id || !name || !cpf || !phone || !email) {
      alert('Preencha todos os campos obrigatórios!');
      return;
    }

    // ✅ Cria o objeto do membro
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
        Cadastrar Membro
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
            <PopupTitle>Cadastrar Membro</PopupTitle>
            <PopupCloseButton onClick={handleClosePopup}>
              ×
            </PopupCloseButton>
          </PopupHeader>

          <PopupBody>
            <p>Preencha os dados do novo membro.</p>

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

            <div style={{ marginTop: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
                ID Plano
              </label>
              <input 
                type="text" 
                placeholder="ID do plano"
                value={idPlan}
                onChange={(e) => setIdPlan(e.target.value)}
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

            <div style={{ marginTop: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
                Bairro
              </label>
              <input 
                type="text" 
                placeholder="Nome do bairro"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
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
                Rua
              </label>
              <input 
                type="text" 
                placeholder="Nome da rua"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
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
                Número
              </label>
              <input 
                type="text" 
                placeholder="Número da casa"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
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

            <div style={{ marginTop: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
                Gênero
              </label>
              <input 
                type="text" 
                placeholder="Masculino, Feminino, Outro"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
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

            <div style={{ marginTop: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', textAlign: 'left' }}>
                Data de Cadastro
              </label>
              <input 
                type="date" 
                value={registrationDate}
                onChange={(e) => setRegistrationDate(e.target.value)}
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

export default Register;