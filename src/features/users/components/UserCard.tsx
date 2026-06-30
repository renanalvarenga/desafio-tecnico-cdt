import { type User } from '../types/user';
import { Card, Name, Email } from './UserCard.styles';

interface UserCardProps {
  user: User;
  onClick: () => void;
}

export const UserCard = ({ user, onClick }: UserCardProps) => (
  <Card onClick={onClick} tabIndex={0} aria-label={`Ver detalhes de ${user.name}`}>
    <Name>{user.name}</Name>
    <Email>{user.email}</Email>
  </Card>
);