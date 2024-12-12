import { Controller, Param, Get, Body, Post, Put, Delete, HttpException, HttpStatus } from '@nestjs/common';
import { User } from './user.entity';
import { lstat } from 'fs';
import { UsersService } from './users.service';
import { ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import { UserInput } from './user-input';

// const users : User[] = [
//     {
//         id: 0,
//         lastname: 'Doe',
//         firstname: 'John',
//         age: 31
//     }
// ]

@ApiTags('users')
@Controller('users')
export class UsersController {

    constructor(
        private service: UsersService
    ) {}

    @Get('all')
    public async getAll(): Promise<User[]> {
        return this.service.getAll(); // Les types sont alignés
    }
    

    @Get(':id')
    public async getById(@Param('id') id: string): Promise<User> {
        // return users[parameter.id];
        return this.service.getById(id);
    }

    @Post()
    @ApiCreatedResponse({
        description: 'The user has been successfully created.'
    })
    public async create(@Body() input: UserInput): Promise<User> {
        // const utilisateur = new User(users.length, input.lastname, input.firstname, input.age);
        // utilisateur.lastname = input.lastname;
        // utilisateur.firstname = input.firstname;

        // users.push(utilisateur);
        return this.service.create(input.lastname, input.firstname, input.age);
    }

    @Put(':id')
    @ApiCreatedResponse({
        description: 'The user has been successfully amended.'
    })
    public async updateUser(@Param('id') id: string, @Body() input: UserInput): Promise<User> {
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
    @ApiCreatedResponse({
        description: 'The user has been successfully deleted.' 
    })
    public async deleteUser(@Param('id') id: string): Promise<User> {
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

        return this.service.deleteUser(+id);
    }

}




