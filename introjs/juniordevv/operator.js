/*
assignment operator
1. assign a variable to a new value
2. declear and assign a variable to a value
*/

let myAge=20; //assign myage to 20
console.log(`my age ${myAge} type of myAge ${typeof myAge}`);

myAge="None of your business";

console.log(`my age ${myAge} type of myAge ${typeof myAge}`);


//addition operator 

let firstNum= 332;
let secondNum= 44;

let sumResult = firstNum+secondNum;

console.log(`Sum is ${sumResult}`);

//concatenation
let str1= "this is 1";
let str2 = "this is 2";
console.log(`${str1+" "+str2}`);

//multiplication

let multiResult =firstNum*secondNum;
console.log(`multi result ${multiResult}`);

let stringMult= str1 * str2;
console.log (`String  multi ${stringMult}`)

//division

let devResult=firstNum/secondNum;
console.log(`dividion results is${devResult}`);

let devision= str1/str2;
console.log(`string division is ${devision}`);


//modulus operator % returns the remainder of dividing 2 numbers

let modular1=firstNum%secondNum;
console.log(`modulus is ${modular1}`);

//comparison operator

const today= new Date();
console.log(today.getDay());





