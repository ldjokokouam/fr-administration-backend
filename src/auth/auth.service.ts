import { Injectable, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService:JwtService
    ) {}
    

    public async validateUser(id: number, password: string): Promise<User | undefined> {
        // On recherche tout d'abord l'utilisateur par ID 
        const user = await this.usersService.getById(id);
        console.log(user);
        // Si l'utilisateur n'existe pas, on lève une exception
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }

        else 
        {
            //if (password === user.password) {
            if (await bcrypt.compareSync(password, user.password)) {
                return user; // si le mot de passe est correcte, on renvoie l'utilisateur
            }
        }

        // Sinon, on retourne undefined
        return undefined;
    }

    async login(user: any) {
        const payload = { username: user.id };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }

}
