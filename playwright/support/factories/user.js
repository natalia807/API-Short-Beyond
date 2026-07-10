import { faker } from '@faker-js/faker';

export const getUser = ()=> {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    
    return {//massa de teste
        name: `${firstName} ${lastName}`,//interpolaçÃo
        email: faker.internet.email({ firstName, lastName}).toLowerCase(),
        password: '123456'
    }

}

export const getUserWithLink = () => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    
    return {//massa de teste
        name: `${firstName} ${lastName}`,//interpolaçÃo
        email: faker.internet.email({ firstName, lastName}).toLowerCase(),
        password: '123456',
        link:{
            original_url: 'https://www.instagram.com/nataliamgss',
            title: 'Meu Instagram'
        }
    }
}