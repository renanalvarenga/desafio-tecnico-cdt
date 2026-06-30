import styled, { keyframes } from 'styled-components';

// Animação de rotação para o spinner
const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const SpinnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  gap: 1rem;
`;

const Spinner = styled.div`
  width: 48px;
  height: 48px;
  border: 4px solid var(--border);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;

const LoadingText = styled.p`
  color: var(--text-muted);
  font-size: 0.95rem;
  font-weight: 500;
`;

/**
 * Componente de feedback visual para estados de carregamento assíncrono.
 */
export const Loader = () => (
  <SpinnerContainer role="status" aria-label="Carregando dados">
    <Spinner />
    <LoadingText>Buscando usuários...</LoadingText>
  </SpinnerContainer>
);