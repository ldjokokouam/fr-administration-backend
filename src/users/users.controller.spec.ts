import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserInput } from './user-input';
import { User } from './user.entity';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';


export type MockType<T> = {
    [P in keyof T]?: jest.Mock<{}>;
};
  
export const repositoryMockFactory: () => MockType<Repository<any>> = jest.fn(() => ({
    findOne: jest.fn(entity => entity),
}));

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        UsersService, 
        { provide: getRepositoryToken(User), useFactory: repositoryMockFactory}
      ]
    }).compile();

    service = module.get<UsersService>(UsersService);
    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getAll', () => {
    it('should return an array of users', async () => {
      const expected = Promise.all([{ 
          id: 0, 
          firstname: 'John',
          lastname: 'Doe',
          age: 23,
          password: 'mdpJohn'
      }]);
      jest.spyOn(service, 'getAll').mockImplementation(() => expected);
      expect(await controller.getAll()).toBe(await expected);
    });
  });

  describe('getById', () => {
    it('should return a single user, with the provided id', async () => {
      const expected = await Promise.all([{
        id: 0,
        firstname: 'John',
        lastname: 'Doe',
        age: 23,
        password: 'mdpJohn'
      }]);
  
      jest.spyOn(service, 'getById').mockImplementation(id => {
        return Promise.resolve({
          id: +id,
          firstname: 'John',
          lastname: 'Doe',
          age: 23,
          password: 'mdpJohn'
        });
      });
      expect(await Promise.all([controller.getById("0")])).toEqual(expected);
    });
  });

  describe('create', () => {
    it('should create a new user and return it', async () => {
      const expected = await Promise.all([{
        id: 0,
        firstname: 'John',
        lastname: 'Doe',
        age: 23,
        password: 'mdpJohn'
      }]);
      
      const input: UserInput = {
        lastname: 'Doe',
        firstname: 'John',
        age: 23,
        password: 'mdpJohn'
      };
    
      // Mock du service create
      jest.spyOn(service, 'create').mockImplementation((lastname, firstname, age, password) => {        
        return Promise.resolve({
          id: 0,
          firstname: firstname,
          lastname: lastname,
          age: age,
          password: password
        });
      });
    
      // Vérifier que la méthode renvoie bien l'utilisateur attendu
      expect(await Promise.all([controller.create (input)])).toEqual(expected);
    });
  });
  

  describe('updateUser', () => {
    it('should update a user and return it', async () => {
      const expected = await Promise.all([{
        id: 0,
        firstname: 'John',
        lastname: 'Doe',
        age: 23,
        password: 'mdpJohn'
      }]);
      
      const input: UserInput = {
        lastname: 'Doe',
        firstname: 'John',
        age: 23,
        password: 'mdpJohn'
      };
    
      // Mock du service create
      jest.spyOn(service, 'updateUser').mockImplementation((id, lastname, firstname, age, password) => {
        return Promise.resolve({
          id: +id,
          firstname: firstname,
          lastname: lastname,
          age: age,
          password: password
        });
      });
    
      // Vérifier que la méthode renvoie bien l'utilisateur attendu
      expect(await Promise.all([controller.updateUser("0", input)])).toEqual(expected);
    });
  });
  
  describe('deletedeleteUser', () => {
    it('should delete a user and return it', async () => {
      const expected = await Promise.all([{
        id: 0,
        firstname: 'John',
        lastname: 'Doe',
        age: 23,
        password: 'mdpJohn'
      }]);
    
      // Mock du service create
      jest.spyOn(service, 'deleteUser').mockImplementation(id => {        
        return Promise.resolve({
          id: +id,
          firstname: 'John',
          lastname: 'Doe',
          age: 23,
          password: 'mdpJohn'
        });
      });
    
      // Vérifier que la méthode renvoie bien l'utilisateur attendu
      expect(await Promise.all([controller.deleteUser("0")])).toEqual(expected);
    });
  });  
  
});



