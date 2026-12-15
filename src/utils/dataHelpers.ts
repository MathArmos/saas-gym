// ========================================
// 🔍 HELPERS DE BUSCA DE DADOS
// ========================================

// Só os campos usados aqui, para aceitar qualquer plano ou membro do app
interface Plano {
  id: string;
  nome: string;
}

interface Membro {
  id: string;
  name: string;
}

export const getNomePlano = (idPlano: string, planos: Plano[]): string => {
  const plano = planos.find(p => p.id === idPlano);
  return plano ? plano.nome : 'Sem plano';
};

export const getNomeMembro = (idMembro: string, membros: Membro[]): string => {
  const membro = membros.find(m => m.id === idMembro);
  return membro ? membro.name : 'Desconhecido';
};
