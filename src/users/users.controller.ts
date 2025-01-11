import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
// import { AuthGuard } from '@nestjs/passport';
import { ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import { UserInput } from './user-input';
import { User } from './user.entity';
import { UsersService } from './users.service';
import { AuthGuard } from '@nestjs/passport';


@ApiTags('users')
@Controller('users')
export class UsersController {

    constructor(
        private service: UsersService
    ) {}

    @Get('all')
    public async getAll(): Promise<User[]> {
        return this.service.getAll(); // Les types sont alignés
    }
    

    @Get(':id')
    public async getById(@Param('id') id: number): Promise<User> {
        return this.service.getById(id);
    }

    @Post()
    @ApiCreatedResponse({
        description: 'The user has been successfully created.'
    })
    public async create(@Body() input: UserInput): Promise<User> {
        return this.service.create(input.lastname, input.firstname, input.age, input.password);
    }
   

    @Put(':id')
    //@UseGuards(AuthGuard('jwt'))
    @ApiCreatedResponse({
        description: 'The user has been successfully amended.'
    })
    public async updateUser(@Param('id') id: number, @Body() input: UserInput): Promise<User> {
        return this.service.updateUser(id, input.lastname, input.firstname, input.age, input.password);
    }

    // Suppression d'un utilisateur par ID
    @Delete(':id')
    @UseGuards(AuthGuard('jwt'))
    @ApiCreatedResponse({
        description: 'The user has been successfully deleted.' 
    })
    public async deleteUser(@Param('id') id: number): Promise<User> {
        return this.service.deleteUser(id);
    }

}




