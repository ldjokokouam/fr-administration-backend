import { Controller, Param, Get, Body, Post, Put, Delete, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { User } from './user.entity';

const users : User[] = [
    {
        id: 0,
        lastname: 'Doe',
        firstname: 'John',
        age: 31
    }
    // ,
    // {
    //     id: 1,
    //     lastname: 'DJOKO KOUAM',
    //     firstname: 'Léa',
    //     age: 21
    // },
    // {
    //     id: 2,
    //     lastname: 'DRIDI',
    //     firstname: 'Nourchene',
    //     age: 23
    // }
]

@Injectable()
export class UsersService {

    public async getAll(): Promise<User[]> {
        //console.log(users);
        return users;
    }

    public async getById(id: string): Promise<User> {
        const user = users.find(u => u.id === +id);
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        return users[id];
    }

    public async create(firstname: string, lastname: string, age: number): Promise<User> {
        const utilisateur = new User(users.length, lastname, firstname, age);
        users.push(utilisateur);
        return utilisateur;
    }

    public async updateUser(id: number, lastname: string, firstname: string, age: number): Promise<User> {

        // Rechercher l'utilisateur par ID
        const user = users.find(u => u.id === id);

        // Si le user n'est pas trouvé, lever une exception
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }

        // Mettre à jour les champs uniquement si des valeurs sont fournies
        if (firstname !== undefined) {
            user.firstname = firstname;
        }
        if (lastname !== undefined) {
            user.lastname = lastname;
        }
        if (age !== undefined) {
            user.age = age;
        }

        // Retourner l'utilisateur mis à jour
        return user;
    }

    // Suppression d'un utilisateur par ID
    public async deleteUser(id: number): Promise<User> {

        // Rechercher l'utilisateur par ID
        const user = users.find(u => u.id === id);
        // Si l'utilisateur n'existe pas, lancer une erreur 404
        if (user === undefined) {
            throw new HttpException(`User with id ${id} not found`, HttpStatus.NOT_FOUND);
        }

        // Supprimer l'utilisateur du tableau
        users.splice(user.id, 1);

        // Réduire l'ID des éléments restants qui ont un ID supérieur à l'ID supprimé
        for (let i = user.id; i < users.length; i++) {
            users[i].id--;
            console.log("taille =", users.length)
        }

        return user;
    }
}
