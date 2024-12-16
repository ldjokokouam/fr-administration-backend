export class User {

    // attributs
    public id: number;
    public lastname: string;
    public firstname: string;
    public age: number;
    public password: string; 

    // constructeur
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