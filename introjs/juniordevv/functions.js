/* 
a function is a block of code
it is executed when called

syntax 
function<name:follow variable rules>(<parameters:optional){}
*/
//declare a variable

//declare a function
//you can 
function introjs() {
  //the rest of your code goes here
  console.log("i am a  js developer");
  console.log("i am new to this");
  console.log("so far so good");
  console.log("");
}

introjs();
//call the function

// functions can take parameters 
//create a function that calculates the area of the circle
//use typeof to check of thr input is valid

function AreaOfCircle(radius=7){
  console.log(`parameter radius is = ${radius}`);
  console.log(`type of radius is =${typeof radius}`);
  let numberradius=Number(radius);
  AreaOfCircle= 3.142*radius*radius;

  //NaN
  if (numberradius) {
    console.log(`radius is a number`);
    
    console.log(`for a circle of radius ${radius} area is ${AreaOfCircle}`)

  } else {
    console.log (`radius is not a number`)
  }
}
let radius= 40;
let myString="hello";


//passing multiple arguments to a function
//function has multiple parameters

//sum is function (a,b){}
//step 1, create the function
//have the parameters : num 1 and num 2
//check if the parameters are okay
//check their types
//calculate the sum

function sum(num1,num2) {
  console.log(`num1 is =${num1} its type is ${typeof num1}`);
  console.log(`num2 is =${num2} its type is ${typeof num2}`);


  let convertedNum1 = Number(num1);
let convertedNum2 = Number(num2);

if (convertedNum1 && convertedNum2){
  let sum = convertedNum1 + convertedNum2;
  console.log(`The sum of ${convertedNum1} + ${convertedNum2} = ${sum}`);
} else {
  console.log(`Ensure your input are numbers`);
}
}


/*
call your function giving it 
1. forget parameters
2. pull the first parameter only second empty
3. put both parameters as numbers
4. test other (bool, string, null) mix and match
*/

sum (true, "hey");
sum();
sum(null,0)


/*
edge cases , my function would fail
if any of the arguments are true
if the arguments num1 or num2 ==> falsey
*/


