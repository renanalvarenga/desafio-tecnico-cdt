import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { server } from './mocks/server';
import App from './App';

describe('App Component - Diretório de Usuários', () => {
  
  // CENÁRIO 1: SUCESSO NO CARREGAMENTO E BUSCA

  it('deve carregar a lista de usuários e filtrar pelo nome com sucesso', async () => {
    render(<App />);

    // 1. Verifica se o estado visual de carregamento aparece inicialmente
    expect(screen.getByText(/buscando usuários.../i)).toBeInTheDocument();

    // 2. Aguarda até que o Loader suma e os dados mockados apareçam na tela
    await waitFor(() => {
      expect(screen.queryByText(/buscando usuários.../i)).not.toBeInTheDocument();
    });

    // Verifica se os usuários do mock foram renderizados
    expect(screen.getByText('Patricia Lebsack')).toBeInTheDocument();
    expect(screen.getByText('Chelsey Dietrich')).toBeInTheDocument();

    // 3. Testa a funcionalidade de Busca/Filtro
    const searchInput = screen.getByPlaceholderText(/buscar usuário pelo nome.../i);
    
    // Digita 'patricia' no campo de busca
    fireEvent.change(searchInput, { target: { value: 'patricia' } });

    // Verifica se apenas a Patricia continuou na tela e o Chelsey sumiu
    expect(screen.getByText('Patricia Lebsack')).toBeInTheDocument();
    expect(screen.queryByText('Chelsey Dietrich')).not.toBeInTheDocument();
  });

  // CENÁRIO 2: FALHA NA REQUISIÇÃO (ERRO)

  it('deve exibir uma mensagem de erro amigável se a requisição da API falhar', async () => {
    // Força um comportamento de erro (500) temporariamente para este teste
    server.use(
        http.get('*/users', () => {
            return new HttpResponse(null, { status: 500 });
        })
    );

    render(<App />);
    

    // Aguarda a resposta de falha e verifica a exibição do componente de erro
    await waitFor(() => {
      expect(screen.getByText(/falha ao carregar os dados dos usuários/i)).toBeInTheDocument();
    });

    // Garante que o botão de "Tentar Novamente" está disponível na interface
    expect(screen.getByRole('button', { name: /tentar novamente/i })).toBeInTheDocument();
  });
});