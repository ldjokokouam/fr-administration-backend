import { Entity, PrimaryColumn, Column } from "typeorm";
import { Role } from "../roles/role.entity";
import { OneToOne } from "typeorm/browser";

@Entity() // Indique que cette classe est une entité gérée par TypeORM
export class User {

    @PrimaryColumn() // Clé primaire générée automatiquement
    id: number;

    @Column({ length: 30 }) // Colonne de type texte avec une longueur maximale de 100
    lastname: string;

    @Column({ length: 30 }) // Colonne de type texte avec une longueur maximale de 100
    firstname: string;

    @Column() // Colonne de type nombre
    age: number;

    @Column() // Colonne de type texte (par défaut, pas de longueur spécifiée)
    password: string;

    // Constructeur
    constructor(
        id: number,
        lastname: string,
        firstname: string,
        age: number,
        password: string
    ) {
        this.id = id;
        this.lastname = lastname;
        this.firstname = firstname;
        this.age = age;
        this.password = password;
    }
}
