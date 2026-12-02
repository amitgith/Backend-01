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
