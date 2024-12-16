import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';


const users : User[] = [
    {
        id: 0,
        lastname: 'Doe',
        firstname: 'John',
        age: 31,
        password: 'mdpJohn'
    },
    {
        id: 1,
        lastname: 'DJOKO KOUAM',
        firstname: 'Léa',
        age: 21,
        password: 'mdpLea'
    },
    {
        id: 2,
        lastname: 'DRIDI',
        firstname: 'Nourchene',
        age: 23,
        password: 'mdpNourchene'
    }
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


    public async create(firstname: string, lastname: string, age: number, password: string): Promise<User> {
        
        const saltOrRounds = 10; // Niveau de complexité du hash
        const hashedPassword = await bcrypt.hash(password, saltOrRounds); // Hashage du mot de passe

        // On passe le mot de passe hashé au constructeur
        const utilisateur = new User(users.length, lastname, firstname, age, hashedPassword);

        // On ajoute l'utilisateur au tableau
        users.push(utilisateur);
    
        // Et on retourne l'utilisateur créé
        return utilisateur;
    }
    




    public async updateUser(id: number, lastname?: string, firstname?: string, age?: number, password?: string): Promise<User> {
        // On recherche l'utilisateur par ID
        const user = users.find(u => u.id === id);
    
        // Si l'utilisateur n'est pas trouvé, on lève une exception
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
    
        // Mise à jour des champs uniquement si des valeurs sont fournies
        if (firstname !== undefined) {
            user.firstname = firstname;
        }
        if (lastname !== undefined) {
            user.lastname = lastname;
        }
        if (age !== undefined) {
            user.age = age;
        }
        // Si mot de passe fourni
        if (password !== undefined) {
            user.password = password;  // Le mot de passe est stocké en clair pour l'instant
        }
    
        // On retourne l'utilisateur qui a été mis à jour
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
