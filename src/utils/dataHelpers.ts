// ========================================
// 🔍 HELPERS DE BUSCA DE DADOS
// ========================================

interface Plano {
  id: string;
  nome: string;
  [key: string]: unknown;
}

interface Membro {
  id: string;
  name: string;
  [key: string]: unknown;
}

export const getNomePlano = (idPlano: string, planos: Plano[]): string => {
  const plano = planos.find(p => p.id === idPlano);
  return plano ? plano.nome : 'Sem plano';
};

export const getNomeMembro = (idMembro: string, membros: Membro[]): string => {
  const membro = membros.find(m => m.id === idMembro);
  return membro ? membro.name : 'Desconhecido';
};
