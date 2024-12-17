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

### 6. Test avec le script `modules_et_logiques_metiers_test.sh`

Maintenant que les modules users et association sont complets, on peut les tester avec le script `modules_et_logiques_metiers_test.sh` : 

![](assets/modules_et_logiques_metiers_test)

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

Pour démarrer le test, on lance la commande suivante dans le terminal : 

```bash
npm run test users.controller
```


### **3. Tester avec des paramètres**

Pour la méthode `getById()`, on récupère la structure de `getAll()` mais cette fois-ci on ajoute le paramètre `id`.

```bash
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
```

Pour les méthodes `create`, `updateUser` et `deletedeleteUser` on fournit les paramètres :

-  `create` : `lastname, firstname, age, password`
-  `updateUser` : `id, lastname, firstname, age, password`
-  `deletedeleteUser` : `id`

Concernant les modules `associations` et `roles`, les méthodes reprennent la structure des méthodes de `users.controller.spec.ts`. On a ajouté la méthode `getMembers` qui prend en `id` paramètre.


## **Sécurité**
### **Authentification**
Dans cette partie, nous avons implémenté l'authentification, c'est-à-dire que nous avons restreint l'accès aux APIs uniquement aux utilisateurs authentifiés. 

Pour cela, nous avons installé les modules requis : la bibliothèque **passport**, pour gérer l'authentification, et sa stratégie **passport-local** (basée sur identifiant/mot de passe) :
```bash
npm install --save @nestjs/passport passport passport-local
npm install --save-dev @types/passport-local
npm audit fix
```

Après, nous avons rajouté l'attribut **public password: string;** dans le fichier **user.entity.ts** et nous avons mis à jour son constructeur. 

Dans le fichier **users.service.ts**, nous avons : 
- mis à jour le tableau **users** en ajoutant des mots de passe par défaut pour John, Léa et Nourchene. 
- modifié la méthode **create** pour qu'elle prenne un paramètre password (pour créer des utilisateurs avec un mot de passe)
- modifié la méthode **updateUser**  en ajoutant un paramètre optionnel password pour permettre la mise à jour du mot de passe.

Pour l'instant, nous gérons des mot de passe en clair, il n'y a **pas encore de hachage** effectué (nous le réaliserons plus tard dans cette partie). 

Nous avons touché également au fichier **users.controller.ts** pour l'adapter à la gestion des mots de passe : 
- Lors de la création d'un utilisateur (**create**), on doit maintenant accepter un mot de passe dans le corps de la requête (@Body).
- Lors de la mise à jour d'un utilisateur (**updateUser**), on dois permettre de mettre à jour le mot de passe.

Nous avons également adapté le fichier **user-input.ts** : nous avons rajouté une propriété Password.

### **Module Auth**
Nous avons commencé par générer le module auth : 
```bash
nest generate module auth
```

ainsi qu'un service auth : 
```bash
nest generate service auth
```

--> On remarque que nous avons un dossier **auth** qui s'est rajouté à notre projet, contenant les fichiers **auth.module.ts**, **auth.service.spec.ts** et **auth.service.ts**

Dans le fichier **auth.service.ts**, nous implémentons une méthode **validateUser** qui prend comme paramètres l'id et le password. Elle recherche tout d'abord l'utilisateur par ID, si l'utilisateur n'existe pas, elle lève une exception, sinon elle vérifie le mot de passe : si le mot de passe est correcte, elle renvoie l'utilisateur, sinon, elle retourne undefined.

Pour que le **service Auth** puisse utiliser le **UsersService**, nous l'avons importer dans le **module Auth**.


### **Local Strategy**
Nous avons commencé par créer dans le répertoire src/auth, un fichier nommé **local.strategy.ts** dans lequel nous avons collé le code donné.

Ensuite, nous avons modifié le fichier **auth.module.ts** pour importer et configurer la stratégie locale.

### **Garde**
Pour mettre en place un guard qui permettrait de protéger certains endpoints avec l'authentification, nous avons commencé par générer un contrôleur dans le module auth : 
```bash
nest generate controller auth
```

Nous avons inclu dans notre fichier **auth.controller.ts**, la méthode **login()** donnée, et qui est décorée par **@UseGuards(AuthGuard('local'))** qui la protège. 
Ce qu'il faut savoir sur cette méthode c'est qu'elle délègue toute la logique d'authentification à sa garde. 

Quelques explications : 
- Le AuthGuard utilise la stratégie local définie dans **local.strategy.ts** : 

Si le couple username et password est correct, l'utilisateur est authentifié et ses informations sont retournées.

Sinon, une exception UnauthorizedException est levée.

- La stratégie locale appelle la méthode **validate()** de **local.strategy.ts** pour valider les informations fournies.

- La méthode **validateUser()** dans **auth.service.ts** est appelée pour vérifier les informations de connexion.

Avant de tester notre API, il nous est demandé de "faire le nécessaire d'un point de vue base de données", ce qui revient à vérifier que le service **AuthService** contient bel-et-bien la méthode **validateUser** et que le tableau d'utilisateurs **users** contient bien des utilisateurs avec des mots de passe valides.

- Remarque : A chaque fois qu'on utilise un service, on doit l'injecter au niveau du constructeur.

Par exmeple: au niveau du **auth.service**, on injecte dans le constructeur : **private usersService: UsersService**, pour qu'il reconnaisse **users.service**




Nous obtenons le résultat suivant : 
- expected 201 with info of user with ID = 1

![](assets/testAuth1.png)

- expecting 401 Unauthorized

![](assets/testAuth2.png)

### **JWT**
Notre serveur est un serveur REST, et donc stateless. Nous utilisons donc un **Json Web Token (JWT)** pour be pas fournir les informations d'authentification à chaque fois. 

Nous avons commencé par installer le module **passport-jwt** : 
```bash
npm install --save @nestjs/jwt passport-jwt
```

Nous avons ajouté la méthode **login** donnée dans l'énoncé dans le **AuthService** et nous avons configuré l'injection de **JwtService**.

Nous avons crée un fichier **constants.ts** dans le dossier **auth/** pour stocker la clé secrète. Cette clé ne doit pas être stockée dans le code source. 

Nous avons également ajouté et configuré le **JwtModule** dans le module d'authentification **auth.module.ts**.

Lorsqu'on re-teste avec la commande précédente, on reçoit bien le token : 

![](assets/testAuth3.png)


### **JWT Strategy**

Nous allons maintenant implémenter la stratégie JWT. 

Nous avons crée le fichier **jwt.strategy.ts** et nous l'avons rajouté et configuré au niveau du fichier **auth.module**. 

### **Protéger des APIs avec le token**
Nous avons modifié le contrôleur **users.Controller** pour inclure la garde **AuthGuard('jwt')**. Deux options se présentent à nous :

- Option 1 : Protéger toutes les routes du contrôleur, en ajoutant **@UseGuards(AuthGuard('jwt'))** au niveau du contrôleur.
- Option 2 : Protéger uniquement certaines routes, en ajoutant **@UseGuards(AuthGuard('jwt'))** uniquement sur les méthodes que nous voulions protéger.

Nous nous sommes penchées sur la première option, souhaitant maximiser notre sécurité.

Pour tester, n'importe quelle méthode, la **get all users** par exemple, il faut se connecter (**login**) avant, de récupérer le token renvoyé que l'on vient inclure dans notre requête **get all users** : 

![](assets/testAuth4.png)

Si on ne fait pas login avant, on a pas le droit d'exécuter aucune requête : 

![](assets/testAuth.png)

### **Fonction de hashage**
Nous allons intégrer maintenant le hachage de mot de passe à notre projet.

Nous commençons par installer les modules **bcrypt** (pour générer des hash sécurisés) et ses types :
```bash
npm i bcrypt
npm i -D @types/bcrypt
```

Dans **users.service.ts**, nous allons importer **bcrypt** et modifier la méthode **create**  de façon à transformer le mot de passe en un hash sécurisé, avant de l'envoyer au constructeur et de créer un utilisateur.


Dans **auth.service.ts**, nous allons maintenant importer **bcrypt** et  modifier la logique de connexion pour vérifier le mot de passe : nous allons comparer le mot de passe fourni par l'utilisateur avec le hash stocké grâce à la fonction **bcrypt.compare(password, hash)**, et on va renvoyer soit l’utilisateur soit "undefined". 

Désormais, lorsqu'on crée un utilisateur, et qu'on lui attribue un message (en clair), il est enregistré avec un mot de passe hashé : 
![](assets/Hashage.png)



### **Helmet**
Nous allons commencer par installer le package **Helmet** en utilisant la commande suivante dans le terminal :
```bash
npm install --save helmet
```

Ainsi, lorsqu'on fait **curl -X http://localhost:3000 -v**, on obtient pleins d'informations sur notre backend : 
![](assets/helmet.png)

Helmet supprime le header **X-Powered-By** , rendant notre application moins exposée et la protégeant des attaques comme e clickjacking, l'exécution de scripts malveillants (XSS), et bien plus encore.
