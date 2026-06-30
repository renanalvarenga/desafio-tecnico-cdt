import { ErrorContainer, ErrorText, RetryButton } from './ErrorMessage.styles';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => (
  <ErrorContainer role="alert">
    <ErrorText>{message}</ErrorText>
    {onRetry && <RetryButton onClick={onRetry}>Tentar Novamente</RetryButton>}
  </ErrorContainer>
);