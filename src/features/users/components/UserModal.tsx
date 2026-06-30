import { useEffect } from 'react';
import type { User } from '../types/user';
import {
  Overlay,
  ModalBox,
  CloseButton,
  ModalHeader,
  Title,
  InfoSection,
  InfoGroup,
  Label,
  Value
} from './UserModal.styles';

interface UserModalProps {
  user: User | null;
  onClose: () => void;
}

export const UserModal = ({ user, onClose }: UserModalProps) => {
  // Retorna nulo se não houver usuário selecionado (não renderiza nada)
  if (!user) return null;

  // Acessibilidade: Fecha o modal ao pressionar a tecla "Esc"
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <Overlay onClick={onClose} role="dialog" aria-modal="true" aria-label={`Detalhes de ${user.name}`}>
      {/* O stopPropagation impede que o clique de fechar o Overlay dispare dentro do card do modal */}
      <ModalBox onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose} aria-label="Fechar modal">
          &times;
        </CloseButton>

        <ModalHeader>
          <Title>{user.name}</Title>
        </ModalHeader>

        <InfoSection>
          <InfoGroup>
            <Label>E-mail</Label>
            <Value>{user.email}</Value>
          </InfoGroup>

          <InfoGroup>
            <Label>Telefone</Label>
            <Value>{user.phone}</Value>
          </InfoGroup>

          <InfoGroup>
            <Label>Empresa</Label>
            <Value>{user.company.name}</Value>
          </InfoGroup>

          <InfoGroup>
            <Label>Cidade</Label>
            <Value>{user.address.city}</Value>
          </InfoGroup>
        </InfoSection>
      </ModalBox>
    </Overlay>
  );
};