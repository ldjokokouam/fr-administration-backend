import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import { Role } from './role.entity';
import { User } from '../users/user.entity';
import { Association } from '../associations/association.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Role, User, Association])],
  providers: [RolesService],
  controllers: [RolesController],
})
export class RolesModule {}
