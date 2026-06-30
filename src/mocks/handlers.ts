import { http, HttpResponse } from 'msw';

// Dados simulados que a API mockada vai retornar no cenário de sucesso
export const mockUsers = [
    { id: 1, name: 'Patricia Lebsack', email: 'patricia@example.com', phone: '123-456', company: { name: 'Romaguera' }, address: { city: 'South Elvis' } },
    { id: 2, name: 'Chelsey Dietrich', email: 'chelsey@example.com', phone: '789-012', company: { name: 'Keebler' }, address: { city: 'Roscoeview' } }
];

export const handlers = [
    // Intercepta a rota de listagem de usuários
    http.get('https://jsonplaceholder.typicode.com/users', () => {
        return HttpResponse.json(mockUsers);
    }),
];