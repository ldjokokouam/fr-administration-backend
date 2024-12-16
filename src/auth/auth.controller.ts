import { Controller, Post, Request } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  
    // @UseGuards(AuthGuard('local')) // Liste des gardes qui vont protéger
    @Post('login')
    async login(@Request() request) {
      //return request.user;
      //console.log(request);
      return this.authService.login(request.body);
    }

    
}