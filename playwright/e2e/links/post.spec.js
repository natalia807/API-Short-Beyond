import {test, expect} from '@playwright/test'
import { linksService } from '../../support/services/links'
import { getUserWithLink } from '../../support/factories/user'

import { authService } from '../../support/services/auth'

test.describe('POST /api/links', ()=> {


    test('deve encurtar um novo link', async({request})=> {
        

        const login = authService(request);
        const link = linksService(request);
        
        const user = getUserWithLink()

        //Usuário passa existir no banco da API
        await login.createUser(user);

        //Pegar o token (Como ele acabou de ser criado, o login vai funcionar perfeitamente)
        const token = await login.getToken(user);
        const response = await link.createLink(user.link, token);

/*        {
  "message": "Link criado com sucesso",//toBe
  "data": {//toHaveProperty
    "id": 1,
    "original_url": "https://www.exemplo.com/uma-url-muito-longa-que-precisa-ser-encurtada",
    "short_code": "abc12",
    "title": "Exemplo de Site"
  }
}*/

        expect(response.status()).toBe(201);

        const {data, message} = await response.json();

        expect(data).toHaveProperty('id');
        expect(data).toHaveProperty('original_url', user.link.original_url);
        expect(data).toHaveProperty('title', user.link.title);
        expect(data.short_code).toMatch(/^[a-zA-Z0-9]{5}$/);
        expect(message).toBe('Link criado com sucesso');
    })
})