import {test, expect} from '@playwright/test'

test.describe('POST /api/links', ()=> {


    test('deve encurtar um novo link', async({request})=> {

        const user = {
            name: 'Natália Maitê',
            email: 'natalia@email.com',
            password: '123456',
            link: {
                
                originalUrl: "https://www.instagram.com/nataliamgss",
                title: "Meu Instagram"

            }
        }


        await request.post('http://localhost:3333/api/links', {
            headers: {
                Authorizations: 'Bearer ${toke'
            },//implementação do token
            data: user.link
        })

        expect(Response.status()).toBe(201);
    })
})