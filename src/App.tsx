import { useState, useEffect, useMemo } from 'react';
import styled from 'styled-components';
import { GlobalStyles } from './styles/GlobalStyles';
import { getUsers } from './features/users/services/userServices';
import type { User } from './features/users/types/user';
import { Loader } from './components/Loader';
import { ErrorMessage } from './components/ErrorMessage';
import { UserCard } from './features/users/components/UserCard';
import { UserModal } from './features/users/components/UserModal';

const Header = styled.header`
  margin-bottom: 2.5rem;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.25rem;
  color: var(--text-main);
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  color: var(--text-muted);
`;

const SearchInput = styled.input`
  width: 100%;
  max-width: 500px;
  padding: 0.75rem 1rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 1rem;
  margin: 1.5rem auto 2.5rem auto;
  display: block;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
`;

const EmptyState = styled.p`
  text-align: center;
  color: var(--text-muted);
  grid-column: 1 / -1;
  padding: 2rem;
`;

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Função responsável por buscar os dados da API
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Ocorreu um erro inesperado.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Otimização: useMemo evita re-filtrar a lista se outros estados independentes mudarem
  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  return (
    <>
      <GlobalStyles />
      <Header>
        <Title>Diretório de Usuários</Title>
        <Subtitle>Desafio Técnico - CTD Software</Subtitle>
      </Header>

      <SearchInput
        type="text"
        placeholder="Buscar usuário pelo nome..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {loading && <Loader />}

      {error && <ErrorMessage message={error} onRetry={fetchUsers} />}

      {!loading && !error && (
        <Grid>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onClick={() => setSelectedUser(user)}
              />
            ))
          ) : (
            <EmptyState>Nenhum usuário encontrado com o nome "{searchTerm}".</EmptyState>
          )}
        </Grid>
      )}

      <UserModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </>
  );
}

export default App;
