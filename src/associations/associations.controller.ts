import { AssociationsService } from './associations.service';
import { Controller, Param, Get, Body, Post, Put, Delete, HttpException, HttpStatus } from '@nestjs/common';
import { User } from '../users/user.entity';
import { UsersService } from '../users/users.service';
import { Association } from './association.entity';

@Controller('associations')
export class AssociationsController {

    constructor(
        private service: AssociationsService
    ) {}

    @Get(':id/members')
    getMembers(@Param() parameter): User[] {
        return this.service.getMembers(+parameter.id);
    }

    @Get('all')
    getAll(): Association[] {
        return this.service.getAll();
    }

    @Get(':id')
    getById(@Param() parameter): Association {
        return this.service.getById(parameter.id);
    }

    @Post()
    create(@Body() input: any): Association {
        return this.service.create(input.idUsers, input.name);
    }

    @Put(':id')
    updateAssociation(@Param() parameter: any, @Body() input: any): Association {
        return this.service.updateAssociation(+parameter.id, input.idUsers, input.name);
    }

    // Suppression d'un utilisateur par ID
    @Delete(':id')
    deleteUser(@Param() parameter): Association {
        return this.service.deleteUser(+parameter.id);
    }
}
