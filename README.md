# Projet WEB

## **Description**
Ce projet utilise le framework **NestJS** pour implémenter une API backend capable de :
- Gérer des utilisateurs (CRUD).
- Gérer des associations (CRUD).
- Interconnecter les modules pour fournir des fonctionnalités avancées.

## **Structure du projet**
- **Users Module** : Gère les opérations CRUD sur les utilisateurs.
- **Associations Module** : Gère les opérations CRUD sur les associations et récupère leurs membres.

## **Installations nécessaires**

Commencer par installer [NodeJS], une plateforme qui permet d'exécuter du JavaScript côté serveur. On l'installe directement depuis le site. (https://nodejs.org/en/download/prebuilt-installer)

On installe également [PostMan] aussi depuis le site.  (https://www.postman.com/) 
C'est un outil pour tester les API backend, en envoyant des requêtes HTTP et en visualisant les réponses.


## **Étapes du projet**

1. Premiers pas avec NestJS 
2. Contrôleurs et première API
3. Modules et logique métier
4. TypeORM, Repository et données
5. OpenAPI
6. Tester son backend NestJS
7. Sécurité
8. Développement


## **1. Premiers pas avec NestJS**

### **Pourquoi NodeJS ?**
NestJS est un framework pour Node.js qui utilise TypeScript, idéal pour construire des applications backend rapides, organisées et faciles à maintenir grâce à sa structure modulaire et ses bonnes pratiques intégrées.

### **Installation de NestJS**

Installer la CLI de NestJS : 

``` bash
npm i -g @nestjs/cli
```

### **Création d'un projet avec un squelette NestJS**
Un squelette est une structure de projet préconfigurée, contenant tous les fichiers de base nécessaires pour démarrer rapidement. Ce squelette inclut des fichiers pour le démarrage, des exemples de modules, des contrôleurs et des services.


Nous avons crée un nouveau projet en exécutant :

``` bash
nest new fr-administration
```

### **Lancement du serveur**

Le node module est propore à chacun, il ne peut pas être mis sur Git, donc ne pas oublier de faire 
``` bash
npm install
```
avant de run le backend : 
``` bash
npm run start
```

Le serveur sera accessible par défaut à l'adresse  : 


On peut tester avec une requête HTTP GET :
![Sur PostMan](assets/TestLancementServeur.png)

Tout fonctionne bien, on a un code 200 et une réponse : Hello World ! 


### **Modules**
Les modules dans NestJS servent à organiser le code en regroupant les fonctionnalités liées à une même responsabilité métier.

La commande pour créer un module est : 
``` bash
nest g module <nom-du-module>
```

Nous avons crée un module user : 
``` bash
nest g module users
```

## **2. Contrôleurs et première API**

### **Premier contrôleur**
Un contrôleur dans NestJS gère les requêtes HTTP et lie les routes aux méthodes de traitement définies dans le backend.

Nous avons crée un premier contrôleur pour notre module users, prcédemment crée dans la première partie, à l'aide de la commande suivante : 
``` bash
nest g controller users
```

### **Premier endpoint**
Un endpoint est une URL qui permet à un client d'accéder aux ressources du serveur, définie à l'aide de décorateurs comme @Get(), @Post(), ..

Dans users.controller.ts, on a ajouté un premier endpoint pour récupérer une liste d'utilisateurs statiques.

Nous obtenons le résultat suivant, en testant sur PostMan : ![PostMan](assets/TestPremierEndpoint.png)


### **User Model**
Dans le module users, nous avons créé un modèle représentant un utilisateur dans le fichier user.entity.ts, que nous avons crée manuellement. 
Ce modèle inclut les propriétés suivantes : 

- id: un identifiant unique pour chaque utilisateur.
- lastname: le nom de famille de l'utilisateur.
- firstname: le prénom de l'utilisateur.

Nous avons modifié la classe UsersController pour récupérer toutes les données depuis un tableau simulant la base de données. Ce tableau a été initialisé avec un utilisateur par défaut :

``` bash
const users: User[] = [
  {
    id: 0,
    lastname: 'Doe',
    firstname: 'John',
  },
];
```

Nous avons relancé le backend et nous avons testé les endpoints avec Postman pour vérifier que l'on pouvait bien récupérer toutes les données utilisateurs.

![](assets/TestUserModel.png)


### **CRUD**
Pour cette étape, nous avons implémenté toutes les méthodes nécessaires pour gérer les utilisateurs via un CRUD (Create, Retrieve, Update, Delete) dans UsersController. Voici les étapes principales que nous avons suivies :

* **Création (Create)**

Nous avons ajouté un endpoint **POST** pour permettre la création d'un nouvel utilisateur.
L'utilisateur est ajouté à notre tableau users grâce à users.push(newUser).

Les données du nouvel utilisateur sont envoyées via le body de la requête et récupérées avec @Body().
Actuellement, on ne peut pas faire en sorte que le backend gère les IDs automatiquement, on y arrivera un peu plus tard, au niveau du back du backend. Pour l'instant c'est à nous de le créer. En créant à chaque fois un ID égal à la taille du tableau, qui augmente à chaque push. 

- Remarque : 
Au niveau du @Body, au lieu de faire : 
``` bash
@Post()
    create(@Body() input: {id: number, lastname: string, firstname: string}): User {
       ...
    }
```

Il est plus recommandé de faire : 
``` bash
@Post()
    create(@Body() input: any : User {
       ...
    }
```
Pour avoir moins de restrictions. 


Nous avons testé cette fonctionnalité :
![](assets/TestPOST.png)


* **Récupération (Retrieve)**
1. Récupérer tous les utilisateurs

Endpoint : **GET /users/all** (Endpoint STATIQUE)

--> Renvoie tous les utilisateurs sous forme de tableau : 
![](assets/TestGETALL.png)


2. Récupérer un utilisateur par ID

Endpoint : **GET /users/:id**  (Endpoint DYNAMIQUE)
! Il faut accéder  l'id via parametre.id !

--> Renvoie l'utilisateur ayant l'ID fourni : 
![](assets/TestGETID.png)


* **Mise à jour (Update)**
Endpoint : **PUT /users/:id** pour mettre à jour les informations d'un utilisateur.

Les nouvelles données sont récupérées via @Body() et l'ID via @Param().

Seuls les champs renseignés dans le body sont mis à jour. 

![](assets/TestPUT.png)



* **Mise à jour (Update)** 
Endpoint :  **DELETE /users/:id** pour supprimer un utilisateur via son ID.
Pour supprimer un utilisateur, nous avons utilisé la méthode splice() sur notre tableau users.

![](assets/TestDELETE.png)



- Si l'utilisateur demandé n'existe pas (par exemple, pour un ID inexistant), le serveur renvoie une erreur 404 grâce à HttpException.
``` bash 
throw new HttpException(`User with ID ${parameter.id} not found`, HttpStatus.NOT_FOUND);
``` 

![](assets/Test404.png)


## **Modules et logique métier**
1 module ==> 1 et 1 seule responsabilité métier, et les modules travaillent ensemble. 

### **Bonnes pratiques**
La logique métier doit être implémentée dans la **couche services**, appelée uniquement par les contrôleurs pour interagir avec les clients, et les services collaborent directement entre eux pour gérer les dépendances intermodules.

### **1. Génération d'un service utilisateur**
Pour générer un service, on utilise la commande suivante :
```bash
nest g service <nomService>
```
Ce service sera injectable dans le contrôleur grâce au décorateur @Injectable().

Par exemple, dans notre cas, on veut créer le service users : 
```bash
nest g service users
```

### **2. Déplacement de la base de données vers le service
Nous avons déplacé le tableau **users** depuis le **users.controller.ts** vers le **users.service.ts**, et nous avons ajouté un nouvel attribut age à chaque utilisateur :
```bash
{
    id: 0,
    lastname: 'Doe',
    firstname: 'John',
    age: 31
}
```

### **3. Déplacement de la logique métier vers le service**
Dans user.controller.ts , on avait les body des méthodes CRUD, on les a commentés et on a fait des appels sur ces méthodes à partir de users.service.ts  
(Nous avons délocalisé nos méthodes CRUD).

C'est le service qui se charge de TOUT désormais ! 

Par exemple, pour le create dans le controller : 
```bash
@Post()
create(@Body() input: any): User {
    return this.service.create(input.lastname, input.firstname, input.age);
}
```
Implémentation dans le service : 
```bash
create(lastname: string, firstname: string, age: number): User {
    const user = { id: this.users.length, lastname, firstname, age };
    this.users.push(user);
    return user;
}
```

On a refait les tests , qu'on a fait précédemment pour les opérations CRUD, et tout marche ! 


### **4. Génération du module Associations**

Nous avons crée un **module**, un **contrôleur** et un **service** pour les associations :

```bash
nest g module associations
nest g controller associations
nest g service associations
```

Nous avons également crée un fichier **association.entity.ts**, dans lequel nous avons les propriétés suivantes : 
- id : un identifiant unique pour chaque association.
- idUsers : liste des ids des users qui sont dans l'association
- name : le nom de l'association


Dans le associations.service.ts, nous avons déclaré un tableau statique des associations et implémenté les fonctionnalités CRUD :
```bash
const associations: Association[] = [
    { id: 0, 
    name: 'Club A', 
    idUsers: [0, 1] },
];
```

### **5. Faire interagir les services**
Exporter le UsersService dans le module users :

Ajoutez exports: [UsersService] dans users.module.ts :
typescript
Copier le code
@Module({
    providers: [UsersService],
    exports: [UsersService],
})
Importer UsersModule dans le module associations :

typescript
Copier le code
@Module({
    imports: [UsersModule],
    providers: [AssociationsService],
})
Injecter UsersService dans AssociationsService :

typescript
Copier le code
constructor(private usersService: UsersService) {}
Créer un endpoint pour récupérer les membres d’une association :

Dans associations.controller.ts :
typescript
Copier le code
@Get(':id/members')
getMembers(@Param('id') id: number): User[] {
    return this.service.getMembers(+id);
}
Dans associations.service.ts :
typescript
Copier le code
getMembers(associationId: number): User[] {
    const association = this.associations.find(a => a.id === associationId);
    return association ? association.idUsers.map(id => this.usersService.findById(id)) : [];
}

## **OpenAPI**
Nous allons maintenant intégrer Swagger (OpenAPI) à notre projet NestJS. 

### **1. Installation**
Nous avons exécuté la commande suivante pour installer les dépendances nécessaires :
```bash
npm install --save @nestjs/swagger swagger-ui-express
```

Nous avons aussi ajouté quelques lignes au fichier **main.ts**, comme demandé dans le TP. 

En relançant notre backend, et en nous connectant à **http://localhost:3000/api/** , nous obtenons l'interface OpenAPI suivante : 
![](assets/Installation%20OpenAPI.jpeg)

### **2. Configuration**

#### **a) Regroupement d'APIs par tags**
Pour changer le tag "par défaut" des APIs, nous avons le décorateur **@ApiTags('<tag>')** aux controlleurs users et associations. 

Dans notre controlleur association par exemple : 
```bash
import { ApiTags } from '@nestjs/swagger';

@ApiTags('users')
@Controller('users')
export class UsersController {
    ...
```
Nous obtenons ce qui suit : 
![](assets/Configuration%20Swagger.jpeg)


#### **b) Input**
Pour améliorer la documentation des données envoyées via POST/PUT, nous avons crée une classe dédiée avec des propriétés documentées :

```bash
import { ApiProperty } from '@nestjs/swagger';

export class UserInput {
  @ApiProperty({
    description: 'Le prénom de l’utilisateur',
    example: 'John',
  })
  public firstname: string;

  @ApiProperty({
    description: 'Le nom de famille de l’utilisateur',
    example: 'Doe',
  })
  public lastname: string;

  @ApiProperty({
    description: 'L’âge de l’utilisateur',
    example: 30,
    minimum: 18,
  })
  public age: number;
}

Nous avons utilisé cette classe dans nos méthodes de contrôleur users :
```bash
@Post()
@ApiCreatedResponse({
  description: 'L’utilisateur a été créé avec succès.',
})
public async create(@Body() input: UserInput): Promise<User> {
  return this.service.create(input.firstname, input.lastname, input.age);
}
```

Nous obtenons le résultat suivant : 
- GET all Users :
![](assets/GET%20all%20User.jpeg)
- GET User by id :
![](assets/GET%20User%20by%20id.jpeg)
- PUT : 
![](assets/PUT%20user.jpeg)
- DELETE : 
![](assets/DELETE%20user.jpeg)
- POST : 
![](assets/Post%20User.jpeg)


On fait après la même chose pour Association : 
- GET all Associations :
![](assets/GET%20all%20Associations.jpeg)
- GET User by id :
![](assets/GET%20association%20by%20id.jpeg)
- PUT : 
![](assets/PUT%20Association.jpeg)
- DELETE : 
![](assets/DELETE%20association.jpeg)
- POST : 
![](assets/POST%20Association.jpeg)

## **Tester son backend NestJS**

Dans cette partie nous allons écrire des tests unitaires pour s'assurer que les composants de notre backend NestJS fonctionnent comme prévu. 



### **1. Démarrage**

Nous commençons par installer les outils nécessaires : le framework de test jest (utilisé par défaut dans NestJS)
```bash
npm i --save-dev @nestjs/testing
```

### **2. Premier test du contrôleur des users**

On commence par vérifier que le fichier **users.controller.spec.ts** existe bel-et-bien. 
Il est généré automatiquement avec la création du module Users.


### **3. Tester avec des paramètres**