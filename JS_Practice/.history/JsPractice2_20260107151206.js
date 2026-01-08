const rawUsers = [
    { id: 1, name: "Rahul", password: "fb_password", role: "admin" },
    { id: 2, name: "Sanya", password: "123_password", role: "user" },
    { id: 3, name: "Amit", password: "secret_password", role: "user" }
];
const userWithoutPasswords = rawUsers.map(({ password, ...hide })) => hide); // destructuring to hide password from each user object
console.log(userWithoutPasswords);