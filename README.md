# Projet WEB


## Installations nécessaires

Commencer par installer [NodeJS], une plateforme qui permet d'exécuter du JavaScript côté serveur. On l'installe directement depuis le site. (https://nodejs.org/en/download/prebuilt-installer)

On installe également [PostMan] aussi depuis le site.  (https://www.postman.com/) 
C'est un outil pour tester les API backend, en envoyant des requêtes HTTP et en visualisant les réponses.


## Étapes du projet

1. Premiers pas avec NestJS 
2. Contrôleurs et première API
3. Modules et logique métier
4. TypeORM, Repository et données
5. OpenAPI
6. Tester son backend NestJS
7. Sécurité
8. Développement


## 1. Premiers pas avec NestJS 

### Pourquoi NodeJS ? 
NestJS est un framework pour Node.js qui utilise TypeScript, idéal pour construire des applications backend rapides, organisées et faciles à maintenir grâce à sa structure modulaire et ses bonnes pratiques intégrées.

### Installation de NestJS

Installer la CLI de NestJS : 

``` bash
npm i -g @nestjs/cli
```

### Création d'un projet avec un squelette NestJS
Un squelette est une structure de projet préconfigurée, contenant tous les fichiers de base nécessaires pour démarrer rapidement. Ce squelette inclut des fichiers pour le démarrage, des exemples de modules, des contrôleurs et des services.


Nous avons crée un nouveau projet en exécutant :

``` bash
nest new fr-administration
```

### Lancement du serveur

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


### Modules
Les modules dans NestJS servent à organiser le code en regroupant les fonctionnalités liées à une même responsabilité métier.

La commande pour créer un module est : 
``` bash
nest g module <nom-du-module>
```

Nous avons crée un module user : 
``` bash
nest g module users
```

## 2. Contrôleurs et première API

### Premier contrôleur
Un contrôleur dans NestJS gère les requêtes HTTP et lie les routes aux méthodes de traitement définies dans le backend.

Nous avons crée un premier contrôleur pour notre module users, prcédemment crée dans la première partie, à l'aide de la commande suivante : 
``` bash
nest g controller users
```

### Premier endpoint
Un endpoint est une URL qui permet à un client d'accéder aux ressources du serveur, définie à l'aide de décorateurs comme @Get(), @Post(), ..

Dans users.controller.ts, on a ajouté un premier endpoint pour récupérer une liste d'utilisateurs statiques.

Nous obtenons le résultat suivant, en testant sur PostMan : ![PostMan](assets/TestPremierEndpoint.png)


### User Model
Dans le module users, nous avons créé un modèle représentant un utilisateur dans le fichier user.entity.ts. Ce modèle inclut les propriétés suivantes : 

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


### CRUD
Pour cette étape, nous avons implémenté toutes les méthodes nécessaires pour gérer les utilisateurs via un CRUD (Create, Retrieve, Update, Delete) dans UsersController. Voici les étapes principales que nous avons suivies :

* Création (Create)

Nous avons ajouté un endpoint **POST** pour permettre la création d'un nouvel utilisateur.
L'utilisateur est ajouté à notre tableau users grâce à users.push(newUser).

Les données du nouvel utilisateur sont envoyées via le body de la requête et récupérées avec @Body().
Actuellement, on ne peut pas faire en sorte que le backend gère les IDs automatiquement, on y arrivera un peu plus tard, au niveau du back du backend. Pour l'instant c'est à nous de le créer. En créant à chaque fois un ID égal à la taille du tableau, qui augmente à chaque push. 

Nous avons testé cette fonctionnalité :
![](assets/TestPOST.png)


* Récupération (Retrieve)
1. Récupérer tous les utilisateurs

Endpoint : **GET /users/all** (Endpoint STATIQUE)

--> Renvoie tous les utilisateurs sous forme de tableau : 
![](assets/TestGETALL.png)


2. Récupérer un utilisateur par ID

Endpoint : **GET /users/:id**  (Endpoint DYNAMIQUE)
! Il faut accéder  l'id via parametre.id !

--> Renvoie l'utilisateur ayant l'ID fourni : 
![](assets/TestGETID.png)


* Mise à jour (Update)
Endpoint : **PUT /users/:id** pour mettre à jour les informations d'un utilisateur.

Les nouvelles données sont récupérées via @Body() et l'ID via @Param().

Seuls les champs renseignés dans le body sont mis à jour. 

![](assets/TestPUT.png)



* Mise à jour (Update) 
Endpoint :  **DELETE /users/:id** pour supprimer un utilisateur via son ID.
Pour supprimer un utilisateur, nous avons utilisé la méthode splice() sur notre tableau users.

![](assets/TestDELETE.png)



- Si l'utilisateur demandé n'existe pas (par exemple, pour un ID inexistant), le serveur renvoie une erreur 404 grâce à HttpException.
``` bash 
throw new HttpException(`User with ID ${parameter.id} not found`, HttpStatus.NOT_FOUND);
``` 

![](assets/Test404.png)
