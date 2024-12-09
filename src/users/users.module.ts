import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { AssociationsModule } from '../associations/associations.module';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
  //imports: [AssociationsModule]
})
export class UsersModule {}
