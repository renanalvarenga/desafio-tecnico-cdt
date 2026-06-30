import styled from 'styled-components';

export const Card = styled.div`
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.5rem;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
    border-color: #00aeef;
  }
`;

export const Name = styled.h3`
  color: var(--text-main);
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
`;

export const Email = styled.p`
  color: var(--text-muted);
  font-size: 0.9rem;
`