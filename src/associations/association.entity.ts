import { Entity, PrimaryGeneratedColumn, Column, JoinTable, ManyToMany, OneToOne } from "typeorm";
import { User } from "../users/user.entity";
import { Role } from "../roles/role.entity";

@Entity() // Indique que cette classe est une entité gérée par TypeORM
export class Association {

    @PrimaryGeneratedColumn() // Clé primaire générée automatiquement
    id: number;

    @ManyToMany(type => User, { eager: true })
    @JoinTable()
    users: User[];

    @Column({ length: 100 }) // Champ texte avec une longueur maximale de 150
    name: string;


    // Constructeur
    constructor(
        id: number, 
        users: User[], 
        name: string
    ) {
        this.id = id;
        this.users = users;
        this.name = name;
    }
}
