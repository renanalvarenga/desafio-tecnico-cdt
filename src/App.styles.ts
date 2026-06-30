import styled from 'styled-components';

export const Header = styled.header`
  margin-bottom: 2.5rem;
  text-align: center;
`;

export const Title = styled.h1`
  font-size: 2.25rem;
  color: var(--text-main);
  margin-bottom: 0.5rem;
`;

export const Subtitle = styled.p`
  color: var(--text-muted);
`;

export const SearchInput = styled.input`
  width: 100%;
  max-width: 500px;
  padding: 0.75rem 1rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 1rem;
  margin: 1.5rem auto 2.5rem auto;
  display: block;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
`;

export const EmptyState = styled.p`
  text-align: center;
  color: var(--text-muted);
  grid-column: 1 / -1;
  padding: 2rem;
`;