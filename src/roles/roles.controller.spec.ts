import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository, RoleSpecification } from 'typeorm';
import { Role } from './role.entity';
import { RolesController } from './roles.controller';
import { RolesService } from './roles.service';
import { RoleInput } from './role.input';
import { RoleUpdate } from './role.update';

export type MockType<T> = {
  [P in keyof T]?: jest.Mock<{}>;
};

export const repositoryMockFactory: () => MockType<Repository<any>> = jest.fn(() => ({
  findOne: jest.fn(entity => entity),
}));

describe('RolesController', () => {
  let controller: RolesController;
  let service: RolesService;

  const mockRolesService = {
    getByIdUA: jest.fn(),
    getAll: jest.fn(),
    create: jest.fn(),
    updateRole: jest.fn(),
    deleteRole: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolesController],
      providers: [
        {
          provide: RolesService,
          useValue: mockRolesService,
        },
        { provide: getRepositoryToken(Role), useFactory: repositoryMockFactory}
      ]
    }).compile();

    service = module.get<RolesService>(RolesService);
    controller = module.get<RolesController>(RolesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getAll', () => {
    it('should return an array of roles', async () => {
      const expected = Promise.all([{
        id: 1,
        name: "President",
        idUser: 1,
        idAssociation: 1
    }]);
      jest.spyOn(service, 'getAll').mockImplementation(() => expected);
      expect(await controller.getAll()).toBe(await expected);
    });
  });

  describe('getByIdUA', () => {
    it('should return a single role, with the provided idUser and idAssociation', async () => {
      const expected = await Promise.all([{
        id: 1,
        name: "President",
        idUser: 1,
        idAssociation: 1
      }]);
  
      jest.spyOn(service, 'getByIdUA').mockImplementation((idUser, idAssociation) => {
        return Promise.resolve({
          id: 1,
          name: "President",
          idUser: idUser,
          idAssociation: idAssociation
        });
      });
      expect(await Promise.all([controller.getByIdUA(1, 1)])).toEqual(expected);
    });
  });

  describe('create', () => {
    it('should create a new role and return it', async () => {
      const expected = await Promise.all([{
        id: 1,
        name: "President",
        idUser: 1,
        idAssociation: 1
      }]);
      
      const input: RoleInput = {
        name: "President",
        idUser: 1,
        idAssociation: 1
      };
    
      // Mock du service create
      jest.spyOn(service, 'create').mockImplementation((name, idUser, idAssociation) => {        
        return Promise.resolve({
          id: 1,
          name: name,
          idUser: idUser,
          idAssociation: idAssociation
        });
      });
    
      // Vérifier que la méthode renvoie bien le rôle attendu
      expect(await Promise.all([controller.create (input)])).toEqual(expected);
    });
  });

  describe('updateRole', () => {
    it('should update a role and return it', async () => {
      const expected = await Promise.all([{
        id: 1,
        name: "President",
        idUser: 1,
        idAssociation: 1
      }]);
      
      const input: RoleUpdate = {
        name: "President",
      };
    
      // Mock du service create
      jest.spyOn(service, 'updateRole').mockImplementation((name, idAssociation, idUser, ) => {        
        return Promise.resolve({
          id: 1,
          name: name,
          idUser: idUser,
          idAssociation: idAssociation
        });
      });
    
      // Vérifier que la méthode renvoie bien le rôle attendu
      expect(await Promise.all([controller.updateRole(input, 1, 1 )])).toEqual(expected);
    });
  });

  describe('deleteRole', () => {
    it('should delete a role and return it', async () => {
      const expected = await Promise.all([{
        id: 1,
        name: "President",
        idUser: 1,
        idAssociation: 1
      }]);
    
      // Mock du service create
      jest.spyOn(service, 'deleteRole').mockImplementation((idUser, idAssociation) => {        
        return Promise.resolve({
          id: 1,
          name: "President",
          idUser: idUser,
          idAssociation: idAssociation
        });
      });
    
      // Vérifier que la méthode renvoie bien le rôle attendu
      expect(await Promise.all([controller.deleteRole(1, 1)])).toEqual(expected);
    });
  });

});
