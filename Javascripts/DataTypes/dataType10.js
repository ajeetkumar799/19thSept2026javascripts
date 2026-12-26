/*
1. What is an Array in JavaScript?
An Array is a non-primitive data type in JavaScript that is used to store multiple values.
• An array stores multiple values.
• Values are stored in an ordered manner.
• Every element has an index.
• Array indexing starts from 0.
• Arrays can store different data types.
• Arrays are dynamic in size*/
//=================================
// Non-Primitive Datatype: Array
//=================================
// Non-Primitive Datatype: Array : We can Store hetrogenous data in an array
// Array Declaration and Array Initialization
let arr = ["Virat", 20, 50.45, true, "Mango", 675483654386587n];
console.log(arr); //[ 'Virat', 20, 50.45, true, 'Mango', 675483654386587n ]
// Syntax: arrayname[index]
console.log(arr[0]); //Virat
console.log(arr[1]); //20
console.log(arr[2]); //50.45
console.log(arr[3]); //true
console.log(arr[4]); //Mango
console.log(arr[5]); //675483654386587n
