import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AssociationsController } from './associations.controller';
import { AssociationsService } from './associations.service';
import { AssociationInput } from './association-input';
import { Association } from './association.entity';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';
import { Repository } from 'typeorm';

export type MockType<T> = {
  [P in keyof T]?: jest.Mock<{}>;
};
  
export const repositoryMockFactory: () => MockType<Repository<any>> = jest.fn(() => ({
  findOne: jest.fn(entity => entity),
}));

describe('AssociationsController', () => {
  let controller: AssociationsController;
  let service: AssociationsService;

  beforeEach(async () => {
    const mockUsersService = {
      findById: jest.fn(), // Mock de la méthode utilisée dans UsersService
    };

    const mockAssociationsService = {
      getById: jest.fn(),
      getAll: jest.fn(),
      getMembers: jest.fn(),
      create: jest.fn(),
      updateAssociation: jest.fn(),
      deleteAssociation: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AssociationsController],
      providers: [ 
        {
          provide: AssociationsService,
          useValue: mockAssociationsService,
        },
        { provide: getRepositoryToken(User), useFactory: repositoryMockFactory },
        { provide: UsersService, useValue: mockUsersService },
      ]
    }).compile();

    service = module.get<AssociationsService>(AssociationsService);
    controller = module.get<AssociationsController>(AssociationsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getAll', () => {
    it('should return an array of associations', async () => {
      const expected = Promise.all([{
        id: 1,
        users: [
          {
            id: 1,
            lastname: 'Doe',
            firstname: 'John',
            age: 23,
            password: 'mdpJohn'
          },
          {
            id: 2,
            lastname: "Blanc",
            firstname: "Jeanne",
            age: 21,
            password: "mdpJeanne"
          }
        ],
        name: 'A1'
      },
    ]);
      
      jest.spyOn(service, 'getAll').mockImplementation(() => expected);
      expect(await controller.getAll()).toBe(await expected);
    });
  });

  describe('getById', () => {
    it('should return a single association, with the provided id', async () => {
      const expected = await Promise.all([{
        id: 1,
        users: [
          {
            id: 1,
            lastname: 'Doe',
            firstname: 'John',
            age: 23,
            password: 'mdpJohn'
          },
          {
            id: 2,
            lastname: "Blanc",
            firstname: "Jeanne",
            age: 21,
            password: "mdpJeanne"
          },
        ],
        name: 'A1'
      }]);
  
      jest.spyOn(service, 'getById').mockImplementation(id => {
        return Promise.resolve({
          id: id,
          users: [
            {
              id: 1,
              lastname: 'Doe',
              firstname: 'John',
              age: 23,
              password: 'mdpJohn'
            },
            {
              id: 2,
              lastname: "Blanc",
              firstname: "Jeanne",
              age: 21,
              password: "mdpJeanne"
            },
          ],
          name: 'A1'
        });
      });
      expect(await Promise.all([controller.getById(1)])).toEqual(expected);
    });
  });

  describe('getMembers', () => {
    it('should return the members of an association, with the provided id', async () => {
      const expected = await Promise.all([{
          id: 1,
          lastname: 'Doe',
          firstname: 'John',
          age: 31,
          password: 'mdpJohn'
      },
      {
        id: 2,
        lastname: "Blanc",
        firstname: "Jeanne",
        age: 21,
        password: "mdpJeanne"
      }]);
  
      jest.spyOn(service, 'getMembers').mockImplementation(id => {
        // Simule le retour d'une liste d'utilisateurs pour un ID donné
        if (id === 1) {
          return Promise.resolve(expected);
        }
        return Promise.resolve([]);
      });

      expect(await controller.getMembers(1)).toEqual(expected);
    });
  });

  describe('create', () => {
    it('should create a new association and return it', async () => {
      const expected = await Promise.all([{
        id: 1,
        users: [
          {
            id: 1,
            lastname: 'Doe',
            firstname: 'John',
            age: 23,
            password: 'mdpJohn'
          },
          {
            id: 2,
            lastname: "Blanc",
            firstname: "Jeanne",
            age: 21,
            password: "mdpJeanne"
          },
        ],
        name: 'A1'
      }]);
      
      const input: AssociationInput = {
        idUsers: [1,2],
        name: 'A1'
      };
    
      const mockUsers = [
        { id: 1, lastname: 'Doe', firstname: 'John', age: 23, password: 'mdpJohn' },
        { id: 2, lastname: 'Blanc', firstname: 'Jeanne', age: 21, password: 'mdpJeanne' },
      ];
  
      // Mock de la méthode `create` du service
      jest.spyOn(service, 'create').mockImplementation(async (idUsers, name) => {
        // Recherche des utilisateurs correspondants dans `mockUsers`
        const users = mockUsers.filter((user) => idUsers.includes(user.id));
  
        if (users.length !== idUsers.length) {
          throw new Error('One or more user IDs not found');
        }
  
        return {
          id: 1, // ID de l'association créée
          users,
          name,
        };
      });
    
      // Vérifier que la méthode renvoie bien l'utilisateur attendu
      expect(await Promise.all([controller.create(input)])).toEqual(expected);
    });
  });

  describe('updateAssociation', () => {
    it('should update an association and return it', async () => {
      const expected = [
        {
          id: 1,
          users: [
            {
              id: 1,
              lastname: 'Doe',
              firstname: 'John',
              age: 23,
              password: 'mdpJohn',
            },
            {
              id: 2,
              lastname: 'Blanc',
              firstname: 'Jeanne',
              age: 21,
              password: 'mdpJeanne',
            },
          ],
          name: 'A1',
        },
      ];
  
      const input: AssociationInput = {
        idUsers: [1, 2],
        name: 'A1',
      };
  
      const mockUsers = [
        { id: 1, lastname: 'Doe', firstname: 'John', age: 23, password: 'mdpJohn' },
        { id: 2, lastname: 'Blanc', firstname: 'Jeanne', age: 21, password: 'mdpJeanne' },
      ];
  
      jest.spyOn(service, 'updateAssociation').mockImplementation(async (id, idUsers, name ) => {
        const users = mockUsers.filter((user) => idUsers.includes(user.id));
  
        if (users.length !== idUsers.length) {
          throw new Error('One or more user IDs not found');
        }
  
        return {
          id,
          users,
          name,
        };
      });
  
      expect(await Promise.all([controller.updateAssociation(1, input)])).toEqual(expected);
    });
  });
  
  

  describe('deleteAssociation', () => {
    it('should delete a association and return it', async () => {
      const expected = await Promise.all([{
        id: 1,
        users: [
          {
            id: 1,
            lastname: 'Doe',
            firstname: 'John',
            age: 23,
            password: 'mdpJohn'
          },
          {
            id: 2,
            lastname: "Blanc",
            firstname: "Jeanne",
            age: 21,
            password: "mdpJeanne"
          },
        ],
        name: 'A1'
      }]);
    
      // Mock du service create
      jest.spyOn(service, 'deleteAssociation').mockImplementation(id => {        
        return Promise.resolve({
          id: id,
          users: [
            {
              id: 1,
              lastname: 'Doe',
              firstname: 'John',
              age: 23,
              password: 'mdpJohn'
            },
            {
              id: 2,
              lastname: "Blanc",
              firstname: "Jeanne",
              age: 21,
              password: "mdpJeanne"
            },
          ],
          name: 'A1'
        });
      });
    
      // Vérifier que la méthode renvoie bien l'utilisateur attendu
      expect(await Promise.all([controller.deleteAssociation(1)])).toEqual(expected);
    });
  }); 

});
