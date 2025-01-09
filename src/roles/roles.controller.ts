import { Controller, Param, Get, Body, Post, Put, Delete, HttpException, HttpStatus } from '@nestjs/common';
import { Role } from './role.entity';
import { RolesService } from './roles.service';
import { RoleInput } from './role.input';
import { RoleUpdate } from './role.update';
import { ApiCreatedResponse, ApiTags } from '@nestjs/swagger';

@Controller('roles')
export class RolesController {
    constructor(
        private service: RolesService
    ) {}

    @Get('all')
    public async getAll(): Promise<Role[]> {
        return this.service.getAll(); // Les types sont alignés
    }

    @Get(':idUser/:idAssociation')
    public async getByIdUA(@Param('idUser') idUser: number, @Param('idAssociation') idAssociation: number): Promise<Role> {
        return this.service.getByIdUA(+idUser, +idAssociation);
    }

    @Post()
    @ApiCreatedResponse({
        description: 'The role has been successfully created.'
    })
    public async create(@Body() input: RoleInput): Promise<Role> {
        return this.service.create(input.name, input.idUser, input.idAssociation);
    }

    @Put(':idUser/:idAssociation')
    @ApiCreatedResponse({
        description: 'The role has been successfully amended.'
    })
    public async updateRole(@Body() input: RoleUpdate, @Param('idUser') idUser: number, @Param('idAssociation') idAssociation: number): Promise<Role> {
        return this.service.updateRole(input.name, +idUser, +idAssociation);
    }

    @Delete(':idUser/:idAssociation')
    @ApiCreatedResponse({
        description: 'The role has been successfully deleted.' 
    })
    public async deleteRole(@Param('idUser') idUser: number, @Param('idAssociation') idAssociation: number): Promise<Role> {
        return this.service.deleteRole(+idUser, +idAssociation);
    }
}
