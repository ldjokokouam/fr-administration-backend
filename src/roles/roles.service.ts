import { Controller, Param, Get, Body, Post, Put, Delete, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { Role } from './role.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import { Association } from '../associations/association.entity';

// const roles : Role[] = [
//     {
//         // id: 0,
//         name: "President",
//         idUser: 0,
//         idAssociation: 0
//     },
//     {
//         // id: 1,
//         name: "Trésorier",
//         idUser: 1,
//         idAssociation: 1
//     },
//     {
//         // id: 1,
//         name: "Secrétaire",
//         idUser: 2,
//         idAssociation: 1
//     }
// ]

@Injectable()
export class RolesService {

    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,

        @InjectRepository(Association)
        private associationRepository: Repository<Association>,

        @InjectRepository(Role)
        private roleRepository: Repository<Role>
        
    ) {}

    public async getAll(): Promise<Role[]> {
        return this.roleRepository.find();
    }

    public async getByIdUA(idUser: number, idAssociation: number): Promise<Role> {
        const role = await this.roleRepository.findOne({
          where: {
            idUser: idUser,
            idAssociation: idAssociation,
          },
        });
      
        if (!role) {
          throw new NotFoundException(`Role for user ${idUser} in association ${idAssociation} not found`);
        }
      
        return role;
      }
      

      public async create(name: string, idUser: number, idAssociation: number): Promise<Role> {
        // Récupérer l'utilisateur par son ID
        const user = await this.userRepository.findOne({ where: { id: idUser } });
        if (!user) {
            throw new NotFoundException(`User with ID ${idUser} not found`);
        }
    
        // Récupérer l'association par son ID
        const association = await this.associationRepository.findOne({ where: { id: idAssociation } });
        if (!association) {
            throw new NotFoundException(`Association with ID ${idAssociation} not found`);
        }
    
        // Créer un nouvel objet Role avec les relations user et association
        const role = this.roleRepository.create({
            name,
            idUser,      
            idAssociation,
        });
    
        // Sauvegarder le rôle dans la base de données
        return await this.roleRepository.save(role);
    }
    

    public async updateRole(name: string, idUser: number, idAssociation: number): Promise<Role> {
        console.log("idUser :", idUser);
        console.log("idAssociation :", idAssociation);

        const role = await this.roleRepository.findOne({
            where: {
              idUser: idUser,
              idAssociation: idAssociation,
            }
          });
    
        console.log("Role trouvé :", role);
    
        // Si le rôle n'est pas trouvé, lever une exception
        if (!role) {
            throw new NotFoundException(`Role with idUser ${idUser} and idAssociation ${idAssociation} not found`);
        }
    
        // Mettre à jour le champ 'name' si une valeur est fournie
        if (name !== undefined) {
            role.name = name;
        }

        if (idUser !== undefined) {
            role.idUser = idUser;
        }

        if (idAssociation !== undefined) {
            role.idAssociation = idAssociation;
        }
    
        // Sauvegarder le rôle mis à jour dans la base de données
        return await this.roleRepository.save(role);
    }

    public async deleteRole(idUser: number, idAssociation: number): Promise<Role> {
        // Rechercher le rôle par utilisateur et association
        const role = await this.roleRepository.findOne({
            where: {
              idUser: idUser,
              idAssociation: idAssociation,
            },
        });
    
        console.log("Role trouvé :", role);
    
        // Si le rôle n'existe pas, lever une exception 404
        if (!role) {
            throw new HttpException(
                `Role with idUser ${idUser} and idAssociation ${idAssociation} not found`,
                HttpStatus.NOT_FOUND,
            );
        }
    
        // Supprimer le rôle de la base de données
        await this.roleRepository.remove(role);
    
        // Retourner le rôle supprimé
        return role;
    }
}
