import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Association } from '../associations/association.entity';
import { User } from '../users/user.entity';

@Entity()
export class Role {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @ManyToOne(() => User, user => user.roles)  // relation ManyToOne avec User
    @JoinColumn({ name: 'idUser' })  // Associe le nom de la colonne dans la base de données
    user: User;

    @ManyToOne(() => Association, association => association.roles)  // relation ManyToOne avec Association
    @JoinColumn({ name: 'idAssociation' })  // Associe le nom de la colonne dans la base de données
    association: Association;
}
