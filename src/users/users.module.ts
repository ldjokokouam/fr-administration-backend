import { Module, forwardRef } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { RolesModule } from '../roles/roles.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { AssociationsModule } from '../associations/associations.module';
import { AssociationsService } from '../associations/associations.service';

@Module({
  imports: [
    forwardRef(() => AssociationsModule), 
    TypeOrmModule.forFeature([User])
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
