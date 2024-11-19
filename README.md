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

Nous avons
Nous obtenons le résultat suivant, en testant sur PostMan : ![PostMan](assets/TestPremierEndpoint.png)


### Premier endpoint
![](assets/TestUserModel.png)


useermodel : 
in nus a donnée une bd User et nous a deandé de creer la classe ser dans le fichier user.entity.ts 
Fallait modifier classe UserController pour récuperer toute les données
On a relancé npm run start et  on reteste abec postman