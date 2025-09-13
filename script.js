// TO-DOS
// // an enum with 5 choices
var UserRole;
(function (UserRole) {
    UserRole[UserRole["ADMIN"] = 0] = "ADMIN";
    UserRole[UserRole["GUEST"] = 1] = "GUEST";
    UserRole[UserRole["MODERATOR"] = 2] = "MODERATOR";
    UserRole[UserRole["EDITOR"] = 3] = "EDITOR";
    UserRole[UserRole["MEMBER"] = 4] = "MEMBER";
})(UserRole || (UserRole = {}));
var user = {
    id: 1,
    name: "Daniel Victorioso",
    email: "danielvictorioso.acd@gmail.com",
    isActive: true,
    role: UserRole.ADMIN,
    print: function () {
        console.log("ID: ".concat(this.id));
        console.log("Name: ".concat(this.name));
        console.log("Email: ".concat(this.email));
        console.log("Role: ".concat(UserRole[this.role]));
        console.log("Active: ".concat(this.isActive));
    }
};
user.print();
