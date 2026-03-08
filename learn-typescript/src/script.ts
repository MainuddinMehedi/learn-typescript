
let person = {
    name: 'John Doe',
    age: 30,
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

person.country = 'United states';


// array -------------------------------------------------
let country: string[] = [];

let a: number[] = [];

a.push(1);
a.push('United'); // error because of the string input


let d: string | number;
// nothing other than string and number will be accepted
d = 'person';
d = 44;
d = false; // error when boolean is added


//union type
let b: (number | string)[] = [];


// objects ------------------------------------------------------
let c: object;

// schema is not specified. SO i can give whatever key value pair i want 
c = {
    name: 'John Doe',
    age: 30
}

// But if i specify the schema when declaring i would have to use the same key value pairs 
let e: {
    name: string,
    age: number,
    adult: boolean
}

e = {
    name: 'John Doe',
    age: 30,
    adult: true
}

// error when giving unspecified values
e = {
    name: 'John Doe',
    age: 30,
    adult: true
    country: 'United'
}
// Or when given less values 
e = {
    name: 'John Doe',
    age: 30,
}


// explicit type
let f: object;

f = []; // accepted because array is kind of object
// but if i had given the schema it wouldn't accept it



let x: any[] = [];
let y: {
    name: any,
    age: any,
}


// Functions --------------------------------------------------------
function greet(name: string, age: number): void {
    console.log(`Hello, my name is ${name} and I am ${age} years old.`);
}

greet('John Doe', 30);


// to make a parameter optional --------------------------------
const mFunc = (a: string, b: string, c?: string): string => {
    console.log(a, b, c);
    return a + ' ' + b;
}

const usrDetails = (id: string | number, user: { name: string, age: number }) => {
    console.log(`user id is ${id}, name is ${user.name} and age is ${user.age}`)
}

// type alias -------------------------------------------------
type stringOrNum = string | number;
type userType = { name: string, age: number };

const userDetails = (id: stringOrNum, user: userType) => {
    console.log(`user id is ${id}, name is ${user.name} and age is ${user.age}`)
}

userDetails(4, { name: 'dom', age: 4 })



// Function signature ----------------------------------------------------
let add: (x: number, y: number) => number;

// i can change the name but object properties can't be renamed
add = (h: number, y: number) => {
    return h + y;
}

let user: (
    id: number | string, 
    userInfo: {name: string, age: number}
) => void;

user = (id: number | string, Info: {name: string, age: number}) => {
    console.log(`user id is ${id}, name is ${Info.name} and age is ${Info.age}`)
}

user(4, {name: 'John', age: 50})
