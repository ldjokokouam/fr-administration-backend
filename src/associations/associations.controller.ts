import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import { User } from '../users/user.entity';
import { AssociationInput } from './association-input';
import { Association } from './association.entity';
import { AssociationsService } from './associations.service';

@ApiTags('associations')
@Controller('associations')
export class AssociationsController {

    constructor(
        private service: AssociationsService
    ) {}

    @Get(':id/members')
    public async getMembers(@Param('id') id: number): Promise<User[]> {
        return this.service.getMembers(id);
    }

    @Get('all')
    public async getAll(): Promise<Association[]> {
        return this.service.getAll();
    }

    @Get(':id')
    public async getById(@Param('id') id: number): Promise<Association> {
        return this.service.getById(id);
    }

    @Get(':id/associations')
    public async getAssociationById(@Param('id') idUser: number): Promise<Association[]> {
        return this.service.getAssociationsByUserId(idUser);
    }

    @Post()
    @ApiCreatedResponse({
        description: 'The association has been successfully created.'
    })
    public async create(@Body() input: AssociationInput): Promise<Association> {
        return this.service.create(input.idUsers, input.name);
    }

    @Put(':id')
    @ApiCreatedResponse({
        description: 'The association has been successfully amended.'
    })
    public async updateAssociation(@Param('id') id: number, @Body() input: AssociationInput): Promise<Association> {
        return this.service.updateAssociation(+id, input.idUsers, input.name);
    }

    // Suppression d'un utilisateur par ID
    @Delete(':id')
    @ApiCreatedResponse({
        description: 'The association has been successfully deleted.'
    })
    public async deleteAssociation(@Param('id') id: number): Promise<Association> {
        return this.service.deleteAssociation(id);
    }

    // @Delete(':idAssociation/:idUser')
    // @ApiCreatedResponse({
    //     description: 'The user has been successfully deleted from the association.'
    // })
    // public async deleteUserFromAssociation(@Param('idAssociation') idAssociation: number, @Param('idUser') idUser: number): Promise<User | undefined> {
    //     return this.service.deleteUserFromAssociation(idAssociation, +idUser);
    // }

    @Delete('/users/:idUser/all')
    @ApiCreatedResponse({
        description: 'The user has been successfully deleted from all associations.'
    })
    public async deleteFromUserFromAllAssociations(@Param('idUser') idUser: number): Promise<String> {
        return this.service.deleteFromUserFromAllAssociations(+idUser);
    }

}
