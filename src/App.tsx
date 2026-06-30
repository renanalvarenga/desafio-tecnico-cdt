import { useState, useEffect, useMemo } from 'react';
import { GlobalStyles } from './styles/GlobalStyles';
import { getUsers } from './features/users/services/userServices';
import type { User } from './features/users/types/user';
import { Loader } from './components/Loader';
import { ErrorMessage } from './components/ErrorMessage';
import { UserCard } from './features/users/components/UserCard';
import { UserModal } from './features/users/components/UserModal';
import {
  Header,
  Title,
  Subtitle,
  SearchInput,
  Grid,
  EmptyState
} from './App.styles';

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
        <Title>Lista de Usuários</Title>
        <Subtitle>Desafio Técnico - CDT Software</Subtitle>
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
