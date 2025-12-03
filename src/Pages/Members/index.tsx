import React, { useState, useEffect } from "react";
import { getMembros, createMembro, getPlanos } from "../../axios";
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
    const [membros, setMembros] = useState<any[]>([]);
    const [planos, setPlanos] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // ✅ Busca membros e planos ao carregar
    useEffect(() => {
        carregarDados();
    }, []);

    const carregarDados = async () => {
        try {
            setLoading(true);
            const [dadosMembros, dadosPlanos] = await Promise.all([
                getMembros(),
                getPlanos()
            ]);
            setMembros(dadosMembros);
            setPlanos(dadosPlanos);
        } catch (error) {
            console.error('Erro ao carregar dados:', error);
            alert('Erro ao carregar dados!');
        } finally {
            setLoading(false);
        }
    };

    // ✅ Função para adicionar novo membro
    const handleAdicionarMembro = async (novoMembro: Member) => {
        try {
            const membroSalvo = await createMembro(novoMembro);
            setMembros([...membros, membroSalvo]);
            alert('Membro cadastrado com sucesso!');
        } catch (error) {
            console.error('Erro ao cadastrar membro:', error);
            alert('Erro ao cadastrar membro!');
        }
    };

    // ✅ Função para buscar nome do plano pelo ID
    const getNomePlano = (idPlan: string) => {
        const plano = planos.find((p: any) => p.id === idPlan);
        return plano ? plano.nome : 'Sem plano';
    };

    if (loading) {
        return (
            <MainContent>
                <TitlePage>Carregando...</TitlePage>
            </MainContent>
        );
    }

    return(
        <MainContent>
            <TitlePage>Membros</TitlePage>
            
            <Container>
                <TableHeader>
                    <HeaderItem>Nome</HeaderItem>
                    <HeaderItem>Plano</HeaderItem>
                    <HeaderItem>Status</HeaderItem>
                </TableHeader>

                {membros.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                        Nenhum membro cadastrado ainda.
                    </div>
                ) : (
                    membros.map((membro: any) => (
                        <TableRow key={membro.id}>
                            <DataItem>{membro.name}</DataItem>
                            <DataItem>{getNomePlano(membro.idPlan)}</DataItem>
                            <DataItem>{membro.status}</DataItem>
                        </TableRow>
                    ))
                )}
            </Container>

            <ButtonContainer>
                <Register onSave={handleAdicionarMembro} />
            </ButtonContainer>
        </MainContent>
    )
};

export default Members;