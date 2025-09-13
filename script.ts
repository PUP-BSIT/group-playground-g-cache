// TO-DOS
// // an enum with 5 choices
enum UserRole {
    ADMIN,
    GUEST,
    MODERATOR,
    EDITOR,
    MEMBER
}

type User = {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    isActive?: boolean;
    print() : void;
}

const user: User = {
    id: 1,
    name: "Daniel Victorioso",
    email: "danielvictorioso.acd@gmail.com",
    isActive: true,
    role: UserRole.ADMIN,
    print(){
        console.log(`ID: ${this.id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Email: ${this.email}`);
        console.log(`Role: ${UserRole[this.role]}`);
        console.log(`Active: ${this.isActive}`);
    }
}

user.print();