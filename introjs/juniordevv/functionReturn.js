/* the return statement
its only used inside the function
1. it exits the function at any point required
2.




*/

//you can 
function introjs() {
  //the rest of your code goes here
  console.log("i am a  js developer");
  console.log("i am new to this");
  return; //the function exits here
  console.log("so far so good");
  console.log("");
}
introjs();



//step 1
function promptForAge(){
  let teenAge =prompt("Enter your age");
  console.log(`teen age ${teenAge}`);
  ageMessage(teenAge);
}

function ageMessage(age){
console.log(`age is ${age} type of age is ${typeof age}`);
let ageNumber=Number(age);


//if(){} else {}
  //NaN -> falsey -> NaN =true

  if (!ageNumber){
    alert(`Age is not a number its ${ageNumber}`);
    return;

  }
if (ageNumber<12){
  alert(`${ageNumber} you are too young`);
  return;
}

if (ageNumber<17){
  alert(`${ageNumber} you are a teenager`);
  return;
}

if (ageNumber<35){
  alert(`${ageNumber} just marry`);
  return;
}

if (ageNumber<60){
  alert(`${ageNumber} you are an ancestor`);
  return;
}
alert(`${ageNumber} you are a fossil`) // no need to use else , since the return has catered for taht

} 
