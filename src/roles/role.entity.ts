import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Role {
  // Identifiant unique généré automatiquement
  @PrimaryGeneratedColumn()
  id: number;

  // Nom du rôle
  @Column({ length: 255 })
  name: string;

  @Column()
  idUser: number;

  // Identifiant de l'association associée
  @Column()
  idAssociation: number;

  // Constructeur pour initialiser les attributs
  constructor(id: number, name: string, idUser: number, idAssociation: number) {
    this.id = id;
    this.name = name;
    this.idUser = idUser;
    this.idAssociation = idAssociation;
  }
}

