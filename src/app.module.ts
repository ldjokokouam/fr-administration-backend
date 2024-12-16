import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AssociationsModule } from './associations/associations.module';
import { RolesService } from './roles/roles.service';
import { RolesController } from './roles/roles.controller';
import { RouterModule } from '@nestjs/core';
import { RolesModule } from './roles/roles.module';

@Module({
  imports: [UsersModule, AssociationsModule, RolesModule],
  controllers: [AppController, RolesController],
  providers: [AppService, RolesService],
})
export class AppModule {}
