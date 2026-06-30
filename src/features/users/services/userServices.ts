import { type User } from '../types/user';

const BASE_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Busca a lista de usuários da API JSONPlaceholder.
 * Tratamento de erros básico incluso para capturar falhas de rede ou HTTP status inválidos.
 */
export const getUsers = async (): Promise<User[]> => {
  const response = await fetch(`${BASE_URL}/users`);
  
  if (!response.ok) {
    throw new Error('Falha ao carregar os dados dos usuários. Tente novamente mais tarde.');
  }
  
  return response.json();
};