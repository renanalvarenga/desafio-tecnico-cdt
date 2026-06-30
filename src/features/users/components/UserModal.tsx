import { useEffect } from 'react';
import styled from 'styled-components';
import type { User } from '../types/user';

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(15, 23, 42, 0.6); 
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalBox = styled.div`
  background: var(--bg-card);
  width: 100%;
  max-width: 500px;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  position: relative;
  margin: 1rem;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.2s;

  &:hover {
    color: var(--text-main);
  }
`;

const ModalHeader = styled.div`
  margin-bottom: 1.5rem;
  border-bottom: 1px solid var(--border);
  padding-bottom: 1rem;
`;

const Title = styled.h2`
  color: var(--text-main);
  font-size: 1.5rem;
`;

const InfoSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const InfoGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.span`
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  font-weight: 600;
  margin-bottom: 0.25rem;
`;

const Value = styled.span`
  color: var(--text-main);
  font-size: 1rem;
`;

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