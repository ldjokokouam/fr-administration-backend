import { Controller, Param, Get, Body, Post, Put, Delete, HttpException, HttpStatus } from '@nestjs/common';
import { User } from './user.entity';
import { lstat } from 'fs';

const users : User[] = [
    {
        id: 0,
        lastname: 'Doe',
        firstname: 'John'
    }
]

@Controller('users')
export class UsersController {
    @Get('all')
    getAll(): User[] {
        return users;
    }

    @Get(':id')
    getById(@Param() parameter): User {
        return users[parameter.id];
    }

    @Post()
    create(@Body() input: {id: number, lastname: string, firstname: string}): User {
        const utilisateur = new User(users.length, input.lastname, input.firstname);
        utilisateur.lastname = input.lastname;
        utilisateur.firstname = input.firstname;

        users.push(utilisateur);
        return utilisateur;
    }

    @Put(':id')
    updateUser(@Param('id') id: string, @Body() input: any): User {
        // Convertir l'ID en entier
        const userId = +id;

        // Rechercher l'utilisateur par ID
        const user = users.find(u => u.id === userId);

        // Mettre à jour les champs uniquement si des valeurs sont fournies
        if (input.firstname !== undefined) {
        user.firstname = input.firstname;
        }
        if (input.lastname !== undefined) {
        user.lastname = input.lastname;
        }

        // Retourner l'utilisateur mis à jour
        return user;
    }

    // @Delete(':id')
    // deleteUser(@Param('id') id: string) bool {
    //     // Convertir l'ID en entier
    //     const userId = +id;
        
    //     // Rechercher l'utilisateur par ID
    //     const user = users.find(u => u.id === userId);

    //     user.id = undefined;
    //     user.firstname = undefined;
    //     user.lastname = undefined; 

    // }

    // Suppression d'un utilisateur par ID
    @Delete(':id')
    deleteUser(@Param() parameter): User {
        // Convertir l'ID en entier

        const userId = +parameter.id;

        console.log(users.length);

        // Rechercher l'utilisateur par ID
        const user = users.find(u => u.id === userId);
        // Si l'utilisateur n'existe pas, lancer une erreur 404
        if (user === undefined) {
            throw new HttpException(`User with id ${parameter.id} not found`, HttpStatus.NOT_FOUND);
        }

        // Supprimer l'utilisateur du tableau
        users.splice(user.id, 1);

        return user;
    }

}




