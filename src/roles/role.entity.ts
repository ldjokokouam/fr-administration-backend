export class Role {

    // attributs
    // public id: number;
    public name: string;
    public idUser: number;
    public idAssociation: number;

    // constructeur
    constructor(
        // id: number,
        name: string,
        idUser: number,
        idAssociation: number
    ) {
        // this.id = id;
        this.name = name;
        this.idUser = idUser;
        this.idAssociation = idAssociation;
    }
}