// ========================================
// 💰 FORMATAÇÃO DE VALORES
// ========================================

export const formatarValor = (centavos: string | number): string => {
  const valor = typeof centavos === 'string' ? parseInt(centavos) : centavos;
  return (valor / 100).toLocaleString('pt-BR', { 
    style: 'currency', 
    currency: 'BRL' 
  });
};

// ========================================
// 📅 FORMATAÇÃO DE DATAS
// ========================================

export const formatarData = (data: string): string => {
  return new Date(data).toLocaleDateString('pt-BR');
};

export const formatarDataHora = (data: string): string => {
  return new Date(data).toLocaleString('pt-BR');
};

// ========================================
// 📊 CÁLCULOS DE DATAS
// ========================================

export const calcularDiasAtraso = (dataVencimento: string): number => {
  const hoje = new Date();
  const vencimento = new Date(dataVencimento);
  const diff = Math.floor((hoje.getTime() - vencimento.getTime()) / (1000 * 60 * 60 * 24));
  return diff;
};
