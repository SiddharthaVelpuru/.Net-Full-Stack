export abstract class User {
    public userId: number;
    public name: string;
    public email: string;
    protected accountStatus: string = "Active";

    constructor(userId: number, name: string, email: string) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }

    abstract displayRole(): void;

    public login(): void {
        console.log(`${this.name} logged in successfully.`);
    }
}
