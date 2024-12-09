import { Controller, Param, Get, Body, Post, Put, Delete, HttpException, HttpStatus } from '@nestjs/common';
import { User } from './user.entity';
import { lstat } from 'fs';
import { UsersService } from './users.service';

// const users : User[] = [
//     {
//         id: 0,
//         lastname: 'Doe',
//         firstname: 'John',
//         age: 31
//     }
// ]

@Controller('users')
export class UsersController {

    constructor(
        private service: UsersService
    ) {}

    @Get('all')
    getAll(): User[] {
        // return users;
        return this.service.getAll();
    }

    @Get(':id')
    getById(@Param() parameter): User {
        // return users[parameter.id];
        return this.service.getById(parameter.id);
    }

    @Post()
    create(@Body() input: any): User {
        // const utilisateur = new User(users.length, input.lastname, input.firstname, input.age);
        // utilisateur.lastname = input.lastname;
        // utilisateur.firstname = input.firstname;

        // users.push(utilisateur);
        return this.service.create(input.lastname, input.firstname, input.age);
    }

    @Put(':id')
    updateUser(@Param('id') id: string, @Body() input: any): User {
        // // Convertir l'ID en entier
        // const userId = +id;

        // // Rechercher l'utilisateur par ID
        // const user = users.find(u => u.id === userId);

        // // Mettre à jour les champs uniquement si des valeurs sont fournies
        // if (input.firstname !== undefined) {
        // user.firstname = input.firstname;
        // }
        // if (input.lastname !== undefined) {
        // user.lastname = input.lastname;
        // }

        // // Retourner l'utilisateur mis à jour
        // return user;

        return this.service.updateUser(+id, input.lastname, input.firstname, input.age)
    }

    // Suppression d'un utilisateur par ID
    @Delete(':id')
    deleteUser(@Param() parameter): User {
        // // Convertir l'ID en entier
        // const userId = +parameter.id;

        // // Rechercher l'utilisateur par ID
        // const user = users.find(u => u.id === userId);
        // // Si l'utilisateur n'existe pas, lancer une erreur 404
        // if (user === undefined) {
        //     throw new HttpException(`User with id ${parameter.id} not found`, HttpStatus.NOT_FOUND);
        // }

        // // Supprimer l'utilisateur du tableau
        // users.splice(user.id, 1);

        return this.service.deleteUser(+parameter.id);
    }

}




