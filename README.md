# 👥 Diretório de Usuários

Uma aplicação web moderna, responsiva e robusta para listagem e filtragem de usuários. O projeto consome dados de uma API externa, implementa estados visuais para fluxos assíncronos (carregamento, sucesso e erro) e conta com uma suíte de testes automatizados resilientes utilizando **Vitest**, **React Testing Library** e **Mock Service Worker (MSW)**.

---

## 🚀 Funcionalidades

*   **Listagem de Usuários:** Renderização dinâmica de perfis de usuários consumidos da API JSONPlaceholder.
*   **Busca em Tempo Real:** Filtro preditivo por nome que atualiza a interface instantaneamente.
*   **Estados de Resiliência (UX/UI):**
    *   *Loading State:* Feedback visual amigável enquanto os dados estão sendo buscados.
    *   *Error State:* Tratamento de falhas de requisição com tela de erro explicativa e botão para tentar novamente.
    *   *Empty State:* Feedback claro caso nenhum usuário corresponda ao termo pesquisado.

---

## 🛠️ Tecnologias Utilizadas

*   **React** (com TypeScript)
*   **Vite** (Build tool rápida e leve)
*   **Vitest** (Framework de testes unitários e de integração)
*   **React Testing Library** (Testes focados no comportamento do usuário)
*   **MSW (Mock Service Worker)** (Interceptação de requisições HTTP a nível de rede para testes realistas)

---

## 🧪 Suíte de Testes

Os testes automatizados foram desenhados para garantir a confiabilidade da aplicação sem depender da estabilidade de servidores externos. 

### Cenários Cobertos:
1.  **Sucesso no Carregamento e Busca:** Garante que o estado de carregamento é exibido, os dados simulados pelo MSW aparecem na tela com sucesso e o filtro por nome funciona conforme o esperado.
2.  **Falha na Requisição (Erro 500):** Garanta que, caso a API falhe, a aplicação não quebre e exiba uma mensagem de erro amigável ao usuário com a opção de re-tentativa.

---