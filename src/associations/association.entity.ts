export class Association {

    //attributs
    public id: number;
    public idUsers: number[];
    public name: string;

    // constructeur
    constructor(
        id: number,
        idUsers: number[],
        name: string
    ) {
        this.id = id;
        this.idUsers = idUsers;
        this.name = name;
    }
}