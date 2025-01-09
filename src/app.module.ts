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
import { TypeOrmModule } from '@nestjs/typeorm';
import { Association } from './associations/association.entity';
import { User } from './users/user.entity';
import { Role } from './roles/role.entity';

@Module({
  imports: [ 
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'mydatabase.db',
      entities: [
        User,
        Association,
        Role
      ],
      synchronize: true,
  }),
  UsersModule, 
  AssociationsModule, 
  AuthModule,
  RolesModule,
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
