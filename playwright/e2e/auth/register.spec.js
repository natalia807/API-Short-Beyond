import { expect, test } from '@playwright/test';
import { getUser } from '../../support/factories/user';
import { authService } from '../../support/services/auth';

test.describe('POST /auth/register', () => {

    let auth; // Declara a variável no escopo do describe

    test.beforeEach(({ request }) => {
        // Atribui o serviço à variável do escopo superior (sem o 'const')
        auth = authService(request);
    });

    test('deve cadastrar um novo usuário', async ({ request }) => {
        const user = getUser();

        // Realiza a chamada da API antes de validar a resposta
        const response = await auth.createUser(user);

        // Resultado esperado
        expect(response.status()).toBe(201); // retorna o status code

        const responseBody = await response.json();

        expect(responseBody).toHaveProperty('message', 'Usuário cadastrado com sucesso!');
        expect(responseBody.user).toHaveProperty('id');
        expect(responseBody.user).toHaveProperty('name', user.name);
        expect(responseBody.user).toHaveProperty('email', user.email);
        expect(responseBody.user).not.toHaveProperty('password');
    });

    test('não deve cadastrar quando o e-mail já estiver em uso', async ({ request }) => {
        const user = getUser();

        const preCondition = await auth.createUser(user);
        expect(preCondition.status()).toBe(201);

        // Ação
        const response = await auth.createUser(user);

        // Resultado esperado
        expect(response.status()).toBe(400); 

        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('message', 'Este e-mail já está em uso. Por favor, tente outro.');
    });

    test('não deve cadastrar quando o e-mail é incorreto', async ({ request }) => {
        const user = {
            name: `Natália Maitê`,
            email: 'natalia&email.com',
            password: '123456'
        };

        const response = await auth.createUser(user);
        expect(response.status()).toBe(400);

        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('message', "O campo 'Email' deve ser um email válido");
    });

    test('não deve cadastrar quando o nome não é informado', async ({ request }) => {
        const user = {
            email: 'natalia@email.com', // Corrigido o & para @ para evitar falsos negativos neste cenário
            password: '123456'
        };

        const response = await auth.createUser(user);
        expect(response.status()).toBe(400);

        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('message', "O campo 'Name' é obrigatório");
    });

    test('não deve cadastrar quando o e-mail não é informado', async ({ request }) => {
        const user = {
            name: `Natália Maitê`,
            password: '123456'
        };

        const response = await auth.createUser(user);
        expect(response.status()).toBe(400);

        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('message', "O campo 'Email' é obrigatório");
    });

    test('não deve cadastrar quando a senha não é informada', async ({ request }) => {
        const user = {
            name: `Natália Maitê`,
            email: 'natalia@email.com'
        };

        const response = await auth.createUser(user);
        expect(response.status()).toBe(400);

        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('message', "O campo 'Password' é obrigatório");
    });
});