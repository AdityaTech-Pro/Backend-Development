const rawUsers = [
    { id: 1, name: "Rahul", password: "fb_password", role: "admin" },
    { id: 2, name: "Sanya", password: "123_password", role: "user" },
    { id: 3, name: "Amit", password: "secret_password", role: "user" }
];
const rawUsers2 = rawUsers.map((user) => {
    const { password, ...userWithoutPasswords } = user;
    return userWithoutPasswords;
}); // destructuring to hide password from each user object
console.log(userWithoutPasswords);