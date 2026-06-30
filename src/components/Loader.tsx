import { SpinnerContainer, Spinner, LoadingText } from './Loader.styles';

export const Loader = () => (
  <SpinnerContainer role="status" aria-label="Carregando dados">
    <Spinner />
    <LoadingText>Buscando usuários...</LoadingText>
  </SpinnerContainer>
);