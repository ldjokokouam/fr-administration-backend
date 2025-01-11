import { HttpException, HttpStatus, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { User } from '../users/user.entity';
import { UsersService } from '../users/users.service';
import { Association } from './association.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Role } from '../roles/role.entity';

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

    public async getAssociationsByUserId(idUser: number): Promise<Association[]> {
        const associations = await this.associationRepository.find({
            relations: ['users'], // Charge la relation des utilisateurs pour chaque association
            where: {
                users: {
                    id: idUser, // Filtre les associations où l'utilisateur est membre
                }
            }
        });
        
        console.log("associations trouvées :", associations);
        if (!associations) {
            throw new NotFoundException(`No associations found for user with id ${idUser}`);
        }
    
        //console.log('Associations trouvées pour l’utilisateur:', associations);
        return associations;
    }
    
    
    public async create(idUsers: number[], name: string): Promise<Association | undefined> {
        try {
            idUsers = await this.userExists(idUsers, name);
            console.log('Creating association with name:', name, 'and user IDs:', idUsers);
    
            // Récupérer les utilisateurs par leurs IDs
            const users = await this.userRepository.find({
                where: { id: In(idUsers) },
            });
            // console.log('Fetched users:', users);
    
            // Vérifier si tous les utilisateurs spécifiés existent
            if (!users || users.length !== idUsers.length) {
                throw new NotFoundException('Some users were not found');
            }
            const existingAssociation = await this.associationExists(name);
            if (existingAssociation === undefined) {
                console.log("Association non trouvée");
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
            }
            else {
                if (existingAssociation) {
                    const idU = existingAssociation.users.map(user => user.id);
                    console.log("idU", idU);
                    idUsers = idUsers.concat(idU);
                    console.log("idUsers", idUsers);
                    return this.updateAssociation(existingAssociation.id, idUsers, name);
                }
            }
        } catch (error) {
            console.error('Error while creating association:', error.message, error);
            throw new InternalServerErrorException('Failed to create the association');
        }
    }
    
    public async updateAssociation(id: number, idUsers: number[], name: string): Promise<Association> {
        console.log("associationId :", id);
    
        // Rechercher l'association par ID
        const association = await this.associationRepository.findOneBy({ id });
        //console.log("association trouvée :", association);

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

    // public async deleteUserFromAssociation(idAssociation: number, idUser: number): Promise<User | undefined> {

    //     const user = await this.userRepository.findOneBy({ id: idUser });
    //     if (!user) {
    //         throw new NotFoundException(`User with id ${idUser} not found`);
    //     }

    //     // Récupérer l'association avec ses utilisateurs
    //     const association = await this.associationRepository.findOne({
    //         where: { id: idAssociation },
    //         relations: ['users'], // Charger les utilisateurs de l'association
    //     });
    //     //console.log("association trouvée :", association);
    
    //     // Vérifier si l'association existe
    //     if (!association) {
    //         throw new NotFoundException(`Association with id ${idAssociation} not found`);
    //     }
    //     console.log("users asso", association.users);
    //     for (let i = 0; i < association.users.length; i++) {
    //         if (association.users[i].id === idUser) {
    //             const userToRemove = association.users[i];
    //             console.log("user for", userToRemove);
            
    //             // Supprimer l'utilisateur de la liste des utilisateurs dans l'association
    //             association.users.splice(i, 1);
            
    //             // Sauvegarder les changements dans l'association
    //             await this.associationRepository.save(association);
            
    //             // Retourner l'utilisateur supprimé
    //             return userToRemove;
    //         }
    //         else {
    //             console.log("user not found");
    //             return undefined;
    //         }
    //     }
    // }

    public async deleteFromUserFromAllAssociations(idUser: number): Promise<String> {

        const user = await this.userRepository.findOneBy({ id: idUser });
        if (!user) {
            throw new NotFoundException(`User with id ${idUser} not found`);
        }

        // Récupérer toutes les associations avec leurs utilisateurs
        const associations = await this.associationRepository.find({
            relations: ['users'], // Charger les utilisateurs de chaque association
        });
        console.log("associations trouvées :", associations);
    
        // Vérifier si des associations existent
        if (!associations) {
            throw new NotFoundException(`Association(s) not found`);
        }
    
        // Parcourir toutes les associations
        for (const association of associations) {
            // Parcourir tous les utilisateurs de l'association
            for (let i = 0; i < association.users.length; i++) {
                console.log("Avant", association);
                // Vérifier si l'utilisateur correspond à l'ID spécifié
                if (association.users[i].id === idUser) {
                    // Supprimer l'utilisateur de la liste des utilisateurs dans l'association
                    const userToRemove = association.users[i];
                    //console.log("user for", userToRemove);
                    association.users.splice(i, 1);
                    
                    console.log("Apres", association)
                    console.log("association.id", association.id);
                    if (association.users.length === 0) {
                        // Supprimer l'association si elle n'a plus d'utilisateurs
                        console.log("Suppression de l'association");
                        this.deleteAssociation(+association.id)
                    }
                    // Sauvegarder les changements dans l'association
                    await this.associationRepository.save(association);
    
                }
            }
        }
    
        // Retourner `undefined` si l'utilisateur n'a pas été trouvé dans aucune association
        return "Fait !";
    }

    public async associationExists(name: string): Promise<Association | undefined> {
        // Récupérer toutes les associations avec leurs utilisateurs
        const associations = await this.associationRepository.find({
            relations: ['users'], 
        });
        
        //console.log("associations trouvées :", associations);
        
        // Parcourir les associations pour vérifier si une association avec le même nom existe
        for (const association of associations) {
            if (association.name === name) {
                //console.log(`Association trouvée: ${association.name}`);
                return association; // Retourne l'association dès qu'une correspondance est trouvée
            }
        }
        
        // Retourner undefined si aucune association ne correspond au nom
        //console.log("Aucune association trouvée avec ce nom.");
        return undefined;
    } 
    
    public async userExists(id: number[], name: String): Promise<number[]> {
        // Récupérer toutes les associations avec leurs utilisateurs
        const associations = await this.associationRepository.find({
            relations: ['users'], 
        });

        console.log("associations trouvées :", associations);

        for (const idUser of id) {
            for (const association of associations) {
                for (const user of association.users) {
                    if ((user.id === idUser) && (association.name === name)) {
                        console.log(`User found: ${user.id}`);
                        id = id.filter(id => id !== user.id);
                        console.log("id", id);
                        return id;
                    }
                }
            }
        }
        console.log("User doesn't exists in this association");
        return id;
    }
    

}