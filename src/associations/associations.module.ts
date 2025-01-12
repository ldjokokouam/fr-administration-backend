import { forwardRef, Module } from '@nestjs/common';
import { AssociationsController } from './associations.controller';
import { AssociationsService } from './associations.service';
import { UsersModule } from '../users/users.module';
import { Association } from './association.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/user.entity';

@Module({
  controllers: [AssociationsController],
  providers: [AssociationsService],
  imports: [UsersModule, TypeOrmModule.forFeature([User, Association])],
  exports: [AssociationsService]
})
export class AssociationsModule {}
