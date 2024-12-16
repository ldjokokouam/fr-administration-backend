import { Controller, Param, Get, Body, Post, Put, Delete, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { Role } from './role.entity';
import { RoleUpdate } from './role.update';

const roles : Role[] = [
    {
        // id: 0,
        name: "President",
        idUser: 0,
        idAssociation: 0
    },
    {
        // id: 1,
        name: "Trésorier",
        idUser: 1,
        idAssociation: 1
    },
    {
        // id: 1,
        name: "Secrétaire",
        idUser: 2,
        idAssociation: 1
    }
]

@Injectable()
export class RolesService {
    public async getAll(): Promise<Role[]> {
        //console.log(users);
        return roles;
    }

    public async getByIdUA(idUser: number, idAssociation: number): Promise<Role> {
        console.log("Roles array:", roles);
        const role = roles.find(r => r.idUser === idUser && r.idAssociation === idAssociation);
        console.log("Role", role);

        if (!role) {
          throw new NotFoundException(`Role for user ${idUser} in association ${idAssociation} not found`);
        }
    
        return role;
    }

    public async create(name: string, idUser: number, idAssociation: number): Promise<Role> {
        const role = new Role(name, idUser, idAssociation);
        roles.push(role);
        return role;
    }

    public async updateRole(idUser: number, idAssociation: number, name: string): Promise<Role> {
        console.log("idUser :", idUser)
        console.log("idAssociation :", idAssociation)

        // Rechercher le rôle par ID
        console.log("roles :", roles)

        const role = roles.find(r => r.idUser === idUser && r.idAssociation === idAssociation);
        console.log("Role trouvé :", role);

        // Si le rôle n'est pas trouvé, lever une exception
        if (!role) {
            throw new NotFoundException(`Role with idUser ${idUser} and idAssociation ${idAssociation} not found`);
        }

        // Mettre à jour les champs uniquement si des valeurs sont fournies
        if (name !== undefined) {
            role.name = name;
        }

        // Retourner le rôle mis à jour
        return role;
    }

    public async deleteRole(idUser: number, idAssociation: number): Promise<Role> {
        // Rechercher le rôle par ID
        const role = roles.findIndex(r => r.idUser === idUser && r.idAssociation === idAssociation);
        console.log("Role :",role);
        // Si le rôle n'existe pas, lancer une erreur 404
        if (role === undefined) {
            throw new HttpException(`Role with idUser ${idUser} and idAssociation ${idAssociation} not found`, HttpStatus.NOT_FOUND);
        }

        // Supprimer le rôle du tableau
        const deletedRole = roles.splice(role, 1)[0];

        return deletedRole;
    }
}
