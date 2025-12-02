import React, { useState } from "react"; // ✅ Adicione useState
import { 
    Container, 
    HeaderItem,
    TableHeader, 
    TitlePage,
    TableRow,
    DataItem,
    ButtonContainer,
    MainContent
} from "../../uikit";

import Register from "./ButtonRegister";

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

function Members() {
    const [membros, setMembros] = useState([
        { id: 1, nome: 'Barbara C.', status: 'Ativo', plano: 'Premium' },
        { id: 2, nome: 'João Silva', status: 'Inativo', plano: 'Básico' },
        { id: 3, nome: 'Maria Santos', status: 'Ativo', plano: 'Premium' },
        { id: 4, nome: 'Pedro Costa', status: 'Ativo', plano: 'Básico' },
    ]);

    const handleAdicionarMembro = (novoMembro: Member) => {
        console.log('Novo membro cadastrado:', novoMembro);
    };

    return(
        <MainContent>
            <TitlePage>Membros</TitlePage>
            
            <Container>
                
                <TableHeader>
                    <HeaderItem>Nome</HeaderItem>
                    <HeaderItem>Plano</HeaderItem>
                    <HeaderItem>Status</HeaderItem>
                </TableHeader>

                {membros.map((membro, index) => (
                    <TableRow key={index}> 
                        <DataItem>{membro.nome}</DataItem>
                        <DataItem>{membro.plano}</DataItem>
                        <DataItem>{membro.status}</DataItem>
                    </TableRow>
                ))}
            </Container>

            <ButtonContainer>
                <Register onSave={handleAdicionarMembro} />
            </ButtonContainer>
        </MainContent>
    )
};

export default Members;
