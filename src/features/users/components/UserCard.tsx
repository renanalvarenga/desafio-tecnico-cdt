import styled from 'styled-components';
import { type User } from '../types/user';

const Card = styled.div`
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.5rem;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
    border-color: var(--primary);
  }
`;

const Name = styled.h3`
  color: var(--text-main);
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
`;

const Email = styled.p`
  color: var(--text-muted);
  font-size: 0.9rem;
`;

interface UserCardProps {
  user: User;
  onClick: () => void;
}

/**
 * Card simples para exibição resumida do usuário na listagem principal.
 */
export const UserCard = ({ user, onClick }: UserCardProps) => (
  <Card onClick={onClick} tabIndex={0} aria-label={`Ver detalhes de ${user.name}`}>
    <Name>{user.name}</Name>
    <Email>{user.email}</Email>
  </Card>
);