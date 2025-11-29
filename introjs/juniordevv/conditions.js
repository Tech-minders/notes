/* if
else
  else if
*/
//i statements only executes truthy values
/*
it:(syntax)
if(condition){
///block of code

truthy values ; true, not empty string, numbers apart from 0 and -0
}
*/

// let myVar=7; //falsy value, empty string,0,-0,NaN,undefined

// if (myVar){
//   console.log("executing");
//   console.log(`my var is truthy ${myVar} type of ${typeof myVar}`)

// }; // no output since falsy values are false

//  //else statement 

//  if (myVar>4) {
//   myVar3= myVar++

//     console.log(myVar3);  //only excecutes truethy

//  } else {
//     console.log("the value is below average"); //only executes falsy

//  }



 let teenAge= prompt("enter your age:");
 console.log(`you entered ${teenAge}, and its type is ${typeof teenAge}`); // its a string

 //type conversion -> teenAge to a number

 let newTeenage = Number(teenAge); //parseInt
 console.log(`new converted teenage is ${newTeenage},  and its type is ${typeof newTeenage}`); // its a number

 //if it can be converted  a number --->
 //if it cant be converted ----> NaN
 //you can also add restrictions 

 if (newTeenage ) {
  // will execute only if entered a teenAge is a number 
  console.log("hurray newTeenage converted successfully")
}
  if (newTeenage < 12){
alert(`${newTeenage} is too young`);
  }
  
  else if (newTeenage <18) {
    alert(`${newTeenage} you are a teenager`);
  }

  else if (newTeenage <30) {
    alert(`${newTeenage} you are a teenager`);
  }

  else if (newTeenage <45) {
    alert(`${newTeenage} you need to marry or get married`);
  }

  else if (newTeenage <70) {
    alert(`${newTeenage} you are an ancestor`);
  }

  else  {
    alert("your age is out of range");
  }