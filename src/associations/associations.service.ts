import { HttpException, HttpStatus, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { User } from '../users/user.entity';
import { UsersService } from '../users/users.service';
import { Association } from './association.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Role } from '../roles/role.entity';

// const associations: Association[] = [
//     {
//         id: 0,
//         idUsers: [0,1],
//         name: 'A1'
//     }
//     ,
//     {
//         id: 1,
//         idUsers: [4, 5],
//         name: 'A2'
//     }
// ]

@Injectable()
export class AssociationsService {

    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,

        @InjectRepository(Association)
        private associationRepository: Repository<Association>
        
    ) {
        //this.create([{ "id": 1, "firstname": "John", "lastname": "Doe", "age": 30, "password": "mdpJohn" }], "A3");
    }

    public async getMembers(id: number): Promise<User[]> {
        const association = await this.associationRepository.findOne({
            where: { id },
            relations: ['users'],
        });

        if (!association) {
            throw new NotFoundException(`Association with id ${id} not found`);
        }

        // Retourner les membres de l'association
        return association.users;
    }

    public async getAll(): Promise<Association[]> {
        return this.associationRepository.find();
    }

    public async getById(id: number): Promise<Association> {
        const association = await this.associationRepository.findOneBy({ id });
        console.log("association trouvée :", association);
        
        if (!association) {
            throw new NotFoundException(`Association with id ${id} not found`);
        }
        return association;
    }

    public async create(idUsers: number[], name: string): Promise<Association> {
        try {
            console.log('Creating association with name:', name, 'and user IDs:', idUsers);
    
            // Récupérer les utilisateurs par leurs IDs
            const users = await this.userRepository.find({
                where: { id: In(idUsers) },
            });
            console.log('Fetched users:', users);
    
            // Vérifier si tous les utilisateurs spécifiés existent
            if (!users || users.length !== idUsers.length) {
                throw new NotFoundException('Some users were not found');
            }
    
            // Créer une nouvelle association sans utilisateurs pour obtenir un ID
            const newAssociation = this.associationRepository.create({
                name,
            });
            const savedAssociation = await this.associationRepository.save(newAssociation);
            console.log('Association saved without users:', savedAssociation);
    
            // Ajouter les utilisateurs à l'association
            savedAssociation.users = users;
            const finalAssociation = await this.associationRepository.save(savedAssociation);
            console.log('Final association with users:', finalAssociation);
    
            return finalAssociation;
        } catch (error) {
            console.error('Error while creating association:', error.message, error);
            throw new InternalServerErrorException('Failed to create the association');
        }
    }
    

    
    public async updateAssociation(id: number, idUsers?: number[], name?: string): Promise<Association> {
        console.log("associationId :", id);
    
        // Rechercher l'association par ID
        const association = await this.associationRepository.findOneBy({ id });
        console.log("association trouvée :", association);

        // Si l'association n'est pas trouvée, lever une exception
        if (!association) {
            throw new NotFoundException(`Association with id ${id} not found`);
        }

        // Mettre à jour les champs uniquement si des valeurs sont fournies
        if (idUsers !== undefined) {
            // Récupérer les utilisateurs par leurs IDs
            const users = await this.userRepository.find({
                where: { id: In(idUsers) },
            });
            association.users = users;
        }
        if (name !== undefined) {
            association.name = name;
        }

        // Retourner l'association mise à jour
        return this.associationRepository.save(association);
    }

    // Suppression d'une association par ID
    public async deleteAssociation(id: number): Promise<Association> {

        // Rechercher l'association par ID
        const association = await this.associationRepository.findOne({ where: { id } });

        // Si l'association n'existe pas, lancer une erreur 404
        if (association === null) {
            throw new HttpException(`Association with id ${id} not found`, HttpStatus.NOT_FOUND);
        }

        // Supprimer l'association du tableau
        await this.associationRepository.delete({ id });

        // Réinitialiser la séquence de la base de données SQLite pour l'auto-incrément de l'entité Association
        await this.associationRepository.query('DELETE FROM sqlite_sequence WHERE name="association"');

        return association;
    }
}