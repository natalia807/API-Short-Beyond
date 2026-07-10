//Service Object: requisições de autenticação e usuário da API
export const authService = (request) => {

    //Para testar o encurtador de links, precisamos de um usuário de teste logado:
    const createUser = async (user) => {
        return await request.post('http://localhost:3333/api/auth/register', {
            data: user 
        })
    }
//Envia o e-mail e a senha para o endpoint de autenticação da API validar:
    const login = async (user) => {
        return await request.post('http://localhost:3333/api/auth/login', {
            data: {
                email: user.email,
                password: user.password
            }
        })
    }
//Gera e entrega o Token:
    const getToken = async (user) => {
        //Espera a requisição de login terminar
        const response = await login(user);

        //Espera o Playwright extrair o corpo da resposta em formato JSON
        const body = await response.json();
        
        //Retorna o token puro para o arquivo de teste usar
        return await body.data.token;
    }

    return {
        createUser,
        login,
        getToken
    }
}
/*Imagine que sejam criados 15 arquivos de testes diferentes para várias funcionalidades do sistema 
(encurtar links, listar links, deletar links, ver relatórios). 
Todos eles vão precisar de um usuário logado e de um Token.*/

/*Se não tivesse o auth.js, teria que repetir essas linhas de código de login e 
extração de token dentro de todos os 15 arquivos. Se a rota de login mudasse de 
/api/auth/login para /api/v1/auth, você teria que corrigir 15 arquivos.

Com o auth.js, você altera a rota em um único lugar e todo o seu projeto de testes 
continua funcionando! Ela limpa o seu teste e esconde a complexidade técnica da API.*/