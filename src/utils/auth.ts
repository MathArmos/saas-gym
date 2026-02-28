// TODO: Implementar quando tiver backend real

export interface JwtPayload {
  sub: string;
  exp: number;
  iat: number;
  [key: string]: unknown;
}

// Funções de gerenciamento de token
export const getToken = (): string | null => {
  // TODO: Implementar
  // return localStorage.getItem('token');
  return null;
};

export const setToken = (token: string): void => {
  // TODO: Implementar
  // localStorage.setItem('token', token);
  console.log('TODO: setToken', token);
};

export const removeToken = (): void => {
  // TODO: Implementar
  // localStorage.removeItem('token');
  console.log('TODO: removeToken');
};

// Validação de token
export const isTokenValid = (token: string): boolean => {
  // TODO: Implementar validação JWT
  // Verificar expiração, assinatura, etc
  console.log('TODO: isTokenValid', token);
  return false;
};

// Decodificar token JWT
export const decodeToken = (token: string): JwtPayload | null => {
  // TODO: Implementar decode JWT
  // const payload = JSON.parse(atob(token.split('.')[1]));
  // return payload;
  console.log('TODO: decodeToken', token);
  return null;
};
