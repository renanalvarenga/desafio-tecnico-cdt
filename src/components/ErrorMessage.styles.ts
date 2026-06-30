import styled from 'styled-components';

export const ErrorContainer = styled.div`
  background-color: #fef2f2;
  border: 1px solid #fee2e2;
  border-radius: 8px;
  padding: 1.5rem;
  text-align: center;
  margin: 2rem 0;
`;

export const ErrorText = styled.p`
  color: var(--error);
  font-weight: 500;
  margin-bottom: 1rem;
`;

export const RetryButton = styled.button`
  background-color: var(--error);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s;

  &:hover {
    background-color: #dc2626;
  }
`;