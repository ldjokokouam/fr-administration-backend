import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { use } from 'passport';

@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(User)
        private repository: Repository<User>
    ) {
        //this.create("Doe", "John", 31, "mdpJohn");
    }

    public async getAll(): Promise<User[]> {
        return this.repository.find();
    }

    public async getById(id: number): Promise<User> {
        const user = await this.repository.findOneBy({ id });
        console.log("User", user);
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        return user;
    }

    public async create(lastname: string, firstname: string, age: number, password: string): Promise<User> {  

        // Créer une nouvelle entité utilisateur
        const newUser = this.repository.create({
            lastname,
            firstname,
            age,
            password,
        });        

        return this.repository.save(newUser);
    }
    

    public async updateUser(id: number, lastname?: string, firstname?: string, age?: number, password?: string): Promise<User> {
        // On recherche l'utilisateur par ID
        const user = await this.repository.findOneBy({ id });
    
        // Si l'utilisateur n'est pas trouvé, on lève une exception
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
    
        // Mise à jour des champs uniquement si des valeurs sont fournies
        if (firstname !== undefined) {
            user.firstname = firstname;
            user.firstname = firstname;
        }
        if (lastname !== undefined) {
            user.lastname = lastname;
            user.lastname = lastname;
        }
        if (age !== undefined) {
            user.age = age;
        }
        if (password !== undefined) {
            user.password = password;
        }

        // Retourner l'utilisateur mis à jour
        return this.repository.save(user);
    }
    

    // Suppression d'un utilisateur par ID
    public async deleteUser(id: number): Promise<User> {
        // Récupérer l'utilisateur avant suppression
        const user = await this.repository.findOneBy({ id });
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }

        // Supprimer l'utilisateur
        await this.repository.delete({ id });

        // Réinitialiser la séquence de la base de données SQLite pour l'auto-incrément
        await this.repository.query('DELETE FROM sqlite_sequence WHERE name="users"');

        // Retourner l'utilisateur supprimé
        return user;
    }
}
