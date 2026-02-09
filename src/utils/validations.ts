// ========================================
// 🔍 VALIDAÇÕES BÁSICAS
// ========================================

export interface ValidationError {
  [key: string]: string;
}

// ========================================
// CPF
// ========================================

export const validarCPF = (cpf: string): boolean => {
  const cpfLimpo = cpf.replace(/\D/g, '');
  
  if (cpfLimpo.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpfLimpo)) return false; // 111.111.111-11
  
  return true;
};

export const formatarCPF = (cpf: string): string => {
  const cpfLimpo = cpf.replace(/\D/g, '');
  return cpfLimpo
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
};

// ========================================
// EMAIL
// ========================================

export const validarEmail = (email: string): boolean => {
  return email.includes('@') && email.includes('.');
};

// ========================================
// TELEFONE
// ========================================

export const validarTelefone = (telefone: string): boolean => {
  const telefoneLimpo = telefone.replace(/\D/g, '');
  return telefoneLimpo.length >= 10 && telefoneLimpo.length <= 11;
};

export const formatarTelefone = (telefone: string): string => {
  const telefoneLimpo = telefone.replace(/\D/g, '');
  
  if (telefoneLimpo.length <= 10) {
    return telefoneLimpo
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  }
  
  return telefoneLimpo
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2');
};

// ========================================
// VALORES NUMÉRICOS
// ========================================

export const validarValorPositivo = (valor: string): boolean => {
  const numero = parseInt(valor);
  return !isNaN(numero) && numero > 0;
};

// ========================================
// CAMPOS OBRIGATÓRIOS
// ========================================

export const validarCampoObrigatorio = (valor: string, tamanhoMinimo: number = 1): boolean => {
  return valor.trim().length >= tamanhoMinimo;
};

// ========================================
// CREF (Conselho Regional de Educação Física)
// ========================================

export const validarCREF = (cref: string): boolean => {
  const crefLimpo = cref.replace(/\D/g, '');
  return crefLimpo.length >= 6;
};

export const formatarCREF = (cref: string): string => {
  const crefLimpo = cref.replace(/[^0-9A-Z]/gi, '').toUpperCase();
  return crefLimpo
    .replace(/(\d{6})([A-Z])/, '$1-$2')
    .replace(/([A-Z])(\w{2})/, '$1/$2');
};

// ========================================
// CARTÃO DE CRÉDITO
// ========================================

export const validarCartaoCredito = (numero: string): boolean => {
  const cleaned = numero.replace(/\D/g, '');
  return cleaned.length >= 13 && cleaned.length <= 19;
};

export const validarCVV = (cvv: string): boolean => {
  const cleaned = cvv.replace(/\D/g, '');
  return cleaned.length >= 3 && cleaned.length <= 4;
};

export const formatarCartao = (valor: string): string => {
  const cleaned = valor.replace(/\D/g, '');
  const groups = cleaned.match(/.{1,4}/g) || [];
  return groups.join(' ').slice(0, 19);
};

export const validarNomeCartao = (nome: string): boolean => {
  return nome.trim().length >= 3 && /^[A-Z\s]+$/.test(nome);
};

export const validarDataExpiracao = (mes: string, ano: string): boolean => {
  if (!mes || !ano) return false;

  const mesNum = parseInt(mes);
  const anoNum = parseInt(ano);
  const agora = new Date();
  const anoAtual = agora.getFullYear();
  const mesAtual = agora.getMonth() + 1;

  if (anoNum < anoAtual) return false;
  if (anoNum === anoAtual && mesNum < mesAtual) return false;

  return true;
};

// ========================================
// CEP
// ========================================

export const validarCEP = (cep: string): boolean => {
  const cepLimpo = cep.replace(/\D/g, '');
  return cepLimpo.length === 8;
};

export const formatarCEP = (cep: string): string => {
  const cepLimpo = cep.replace(/\D/g, '');
  return cepLimpo.replace(/(\d{5})(\d)/, '$1-$2');
};
