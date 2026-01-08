const user = {
        name: "Alice",
        email: "9905adityaverma@gail.com",
        password: "Aditya@1234",
        age: 25,
        gender: "Male",
        fb: "https://www.facebook.com/aditya.verma.1292002",
    }
    //const user1 = user; // direct reference copy both user and user1 point to same object in memory and update seen in both
const user1 = {...user }; // {...}-> spread operator
user1.name = "Ajay";
console.log(user);
const { password, ...userWithoutPassword } = user; // destructuring assignment; here we hide password from user object
console.log(userWithoutPassword);
const numbers = [1, 2, 3, 4, 5];
const newNumber = numbers.map((number) => number * 2); // map function creates a new array by applying the function to each element
//console.log(newNumber);const