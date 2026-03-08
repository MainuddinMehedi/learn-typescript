// GENERICS

const addId = <T>(obj: T) => {
  let id = Math.floor(Math.random() * 100);
  return { ...obj, id };
};

let user = addId({
  name: "John Doe",
  age: 30,
  country: "United States",
});

user.age;

// TYPE GUARDS
// previously i could pass string in this but now as i extend it with object i am no longer able to pass string
const addID = <T extends object>(obj: T) => {
  let id = Math.floor(Math.random() * 100);
  return { ...obj, id };
};

// error when passed string
let userr = "Mashrafi";
addID(userr);

// setting a schema
const addingID = <
  T extends {
    name: string;
    age: number;
  }
>(
  obj: T
) => {
  let id = Math.floor(Math.random() * 100);
  return { ...obj, id };
};

// const user1 = addingID({
//   name: "John Doe",
//   age: 30,
// });

// it will accept extra parameters because i'm using generics but the parameters i must give is the one that i set as schema
addingID({
  name: "John",
  age: 20,
  country: "United States",
});




// GENERICS in INTERFACE

interface APIResponse<T> { 
    status: number;
    type: string;
    data: T;
}

const response1: APIResponse<string> = {
    status: 200,
    type: "success",
    data: "Hello, World!",
}