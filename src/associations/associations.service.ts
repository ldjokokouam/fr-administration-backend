import { Controller, Param, Get, Body, Post, Put, Delete, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { Association } from './association.entity';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';

const associations: Association[] = [
    {
        id: 0,
        idUsers: [0,1],
        name: 'A1'
    },
    {
        id: 1,
        idUsers: [4, 5],
        name: 'A2'
    }
]

@Injectable()
export class AssociationsService {

    constructor(
        private service: UsersService
    ) {}

    public async getMembers(id: number): Promise<User[]> {
        console.log("Associations array:", associations);
        const association = associations.find(a => a.id === id);
        console.log("Association", association);
        if (!association){
            return [];
        }
        console.log("Association", association);
        const members: User[] = [];
        for (let i = 0; i < association.idUsers.length; i++) {
            const userId = association.idUsers[i];
            const user = await this.service.getById(userId.toString());
            if (user) {
                members.push(user);
            }
        }
        console.log("Members :", members);
        return members;
    }

    public async getAll(): Promise<Association[]> {
        console.log(associations);
        return associations;
    }

    public async getById(id: number): Promise<Association> {
        const association = associations.find(a => a.id === id);
        console.log("association trouvée :", association);
        
        if (!association) {
            throw new NotFoundException(`Association with id ${id} not found`);
        }
        return associations[id];
    }

    public async create(idUsers: number[], name: string): Promise<Association> {
        console.log("taille =", associations.length)
        const association = new Association(associations.length, idUsers, name);
        associations.push(association);
        return association;
    }
    
    public async updateAssociation(id: number, idUsers: number[], name: string): Promise<Association> {
        console.log("associationId :", id);

        // Vérifiez si associations contient des éléments
        console.log("associations :", associations);
    
        // Rechercher l'association par ID
        const association = associations.find(a => a.id === id);
        console.log("association trouvée :", association);

        // Si l'association n'est pas trouvée, lever une exception
        if (!association) {
            throw new NotFoundException(`Association with id ${id} not found`);
        }

        // Mettre à jour les champs uniquement si des valeurs sont fournies
        if (idUsers !== undefined) {
            association.idUsers = idUsers;
        }
        if (name !== undefined) {
            association.name = name;
        }

        // Retourner l'association mise à jour
        return association;
    }

    // Suppression d'une association par ID
    public async deleteAssociation(id: number): Promise<Association> {

        // Rechercher l'association par ID
        const association = associations.find(a => a.id === id);
        // Si l'association n'existe pas, lancer une erreur 404
        if (association === undefined) {
            throw new HttpException(`Association with id ${id} not found`, HttpStatus.NOT_FOUND);
        }

        // Supprimer l'association du tableau
        associations.splice(association.id, 1);
    
        // Réduire l'ID des éléments restants qui ont un ID supérieur à l'ID supprimé
        for (let i = association.id; i < associations.length; i++) {
            associations[i].id--;
            console.log("taille =", associations.length)
        }

        return association;
    }
}
