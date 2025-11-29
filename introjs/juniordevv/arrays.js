//Learn 17 useful array methods in JavaScript:

let names=['danny','joe','sarah','molly'];

// !toString() => converting an array to string

//let stringName=names.toString()

//console.log(stringName); //danny,joe,sarah,molly

// !join() => changing how the output of an array  prints out on console

// let stringName=names.join(',');
// console.log(stringName);   //danny,joe,sarah,molly

// let stringName=names.join(' and ');
// console.log(stringName);  //danny and joe and sarah and molly

// !concat() => combining the arrays together

// let name2=['john','tom'];

// let joined =names.concat(name2);
// console.log(joined);   //['danny', 'joe', 'sarah', 'molly', 'john', 'tom']

// let name3=['mary','jane'];

// let output2=names.concat(name2,name3); 
// console.log(output2); //['danny', 'joe', 'sarah', 'molly', 'john', 'tom', 'mary', 'jane']

// !splice() => used to remove arrays # it mutates the original array

//mutating arrays can cause errors later , so the best thing is to create a copy
//of arrays and work with it .
// let nameCopy=[...names]; // that is how you copy =>... means spread in

// nameCopy.splice(1,1) //deletes an element using indexes(start,end)
// console.log(nameCopy); //['danny', 'sarah', 'molly'] => joe has been removed 


// !slice() , => it removes without affecting the original array

let slice=names.slice(1,3);
console.log(slice);// ['joe', 'sarah']
console.log(names);// ['danny', 'joe', 'sarah', 'molly']

// !indexOf()

let index =names.indexOf('joe');
console.log(index); // index 1

// lastIndexOf()
let index2 =names.lastIndexOf('joe');
console.log(index2); // index 1


// !forEach() ->higher order ,it loops over the array and call
//each at a time 

names.forEach(n =>{
console.log(n);
})
//to find the length of the array
let count=0;
names.forEach(n =>{
  count ++;
})
console.log(count);

//you can also check the length 
for (let i=0;i>names.length; i++){
  console.log (names[i]);
}

// !map()

let numbers = [1,2,3,4,5,6];
// loop over the array and double each element in the array #multiply each number in the array by 2
//creating a new array
let doubled = numbers.map((n)=> n*2);
console.log(doubled);

let added = numbers.map((n)=> n+4);
console.log(added);

// !filter()
let posts = [
  {title: 'post1', author: 'dan'},
  {title: 'post2', author: 'ann'},
  {title: 'post3', author:'sarah'},
];
let danposts = posts.filter(p=> p.author ==='dan');

console.log(danposts);

// !reduce()

let numms= [1,2,3,3,,4,5,6,7];
//sum of the numbers in an array
let total = numms.reduce((total, currentVal)=>total + currentVal);
console.log(total);
//if you want to specify where the counting will start , you indicate as below
let total2 = numms.reduce((total, currentVal)=>total + currentVal, 20);
console.log(total2);

//to find the max value in an array
//let max = numms.reduce((a,b) =>math.max(a,b), -Infinity);// b=infinity, a= item in the array

//console.log(max);


// !some() 
// it checks if one or more item in the array meets a condition
let isgreaterthan5 = numms.some(n => n >5);
console.log(isgreaterthan5);

// !every()
//its like the opp of some(), all items in array must meet the condition given
let allgreaterthan5 = numms.every(n => n >5);
console.log(allgreaterthan5);

//!flat()
/* flat() -> making it in to one dimensional array without nested array
it only works when the nested array is level one
*/
let num=[1,2,3,4,[5,6],7];

let flat= num.flat();
console.log(num);
console.log(flat);
// to flatten level 2 nested array
let num2=[1,2,3,4,[5,6,[7,8]],9];
let flat3=num2.flat(); 
let flat2=num2.flat(2); // 2 is the level 2, you specify
console.log(flat2)

// !find() , used to find a certain value in array
 let stock = [
  {item:'ketchup', quantity: 32},
  {item:'mayo', quantity :9},
  
 ];
 let mayo = stock.find(s =>s.item ==='mayo');
 console.log(mayo.quantity);

// !findIndex()

let mayo1 = stock.findIndex(s =>s.item ==='mayo');
 console.log(mayo1);

// !sort()
let name3=['danny','joe','sarah','molly','ann'];
//to arrange in alphabetical order
let alph =name3.sort()
console.log(alph);

let nos=[3,4,5,6,62,2];
let sorted = nos.sort();//you can also add a condition ((a,b)=>a-b)
console.log(sorted);

gh repo create introjs --public --source=. --push
