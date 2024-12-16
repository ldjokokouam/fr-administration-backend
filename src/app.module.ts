import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AssociationsModule } from './associations/associations.module';
import { RolesService } from './roles/roles.service';
import { RolesController } from './roles/roles.controller';
import { RouterModule } from '@nestjs/core';
import { RolesModule } from './roles/roles.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [UsersModule, AssociationsModule, RolesModule, AuthModule],
  controllers: [AppController, RolesController],
  providers: [AppService, RolesService],
})
export class AppModule {}
