//============================================================================
// Array Methods: unshift() Method: Add single/multiple elements at the beginning of an Array
//============================================================================


let fruits = [ 'Apple', 'Mango', 'Banana', 'Orange', 'Strawberry', 'Pineapple' ]
console.log(fruits) //[ 'Apple', 'Mango', 'Banana', 'Orange', 'Strawberry', 'Pineapple' ]

fruits.unshift("Avacardo") //['Avacardo', 'Apple', 'Mango', 'Banana', 'Orange', 'Strawberry', 'Pineapple' ]
console.log(fruits) 

fruits.unshift("Pineapple","Chiku") //["Pineapple","Chiku",'Avacardo', 'Apple', 'Mango', 'Banana', 'Orange', 'Strawberry', 'Pineapple' ]
console.log(fruits) 