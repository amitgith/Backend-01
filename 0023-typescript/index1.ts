// let a = 5;
// let b = "Hello";
// let c;
let a: number;
a = 35;
// a = true; // Type 'boolean' is not assignable to type 'number'.
// string | number | bolean

// inference | annotation

// inference
let b = 10; // inference: number

let c: string;

let d: string = "hello";

// d= 25

// any
let product: any = {
  name: "Sample Product",
  //   description: "This is a sample product",
  price: 1000,
};

product.name.toLowerCase();
product.description.toUpperCase();

// Array
// let names = ["Amit", "Sanjeet", "Ram"];
let items: Array<string | number> = [1, "two", 3, "four"];
items.push(44);
items.push("fifty-five");

// tuples

let location: [number, number] = [40.1255, -74.256];
// let user: [string, number] = ["Alice", 30];
// user[2];

// empty array
// let bd = ["string", 25];
let bd: string[][];

bd = [
  ["one", "two"],
  ["three", "four"],
];

let ab: readonly string[] = ["apple", "orange", "banana"];
// ab.push("orange") // Error: Property 'push' does not exist on type 'readonly string[]'.

let embedding: number[];

// object types

// let user = {
//   name: "Amit",
//   email: "amit@gmail.com",
//   age: 30,
// };

// let user: {
//   readonly name: string;
//   email: string;
//   age?: number;
// };

// user = {
//   name: "amit",
//   email: "amit@example.com",
//   age: 24,
// };
// user.name = "sanjeet";
// if (user.email) console.log(user.email.toUpperCase());

// if (user.age) console.log(user.age + 25); // Error: 'user.age' is possibly 'undefined'.

// type aliases

type User = {
  readonly _id: string;
  name: string;
  email: string;
  age: number;
};

let user: User;
user = {
  _id: "123",
  name: "Amit",
  email: "amit@examples.com",
  age: 24,
};
