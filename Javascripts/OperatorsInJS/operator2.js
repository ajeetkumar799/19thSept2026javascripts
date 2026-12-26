//Comparison Operators in JavaScript:
/*
1. Equal to (==) : Loose Equality
• Compares two values.
• Does not strictly check the data types.
• If the data types are different, JavaScript may automatically convert one value to
another before comparing. This is called Type Coercion.
*/
//========================================
// Comparison Operator:
// ==(Equal To) : Loose equality
//=======================================
let a= 5
let b= 5
let c= "5"
let d= 2
let e="4"
let studentname="Virat"
console.log(a==b) //5==5 //true
console.log(a==c) //5 =="5" //Convert string Value into Number and Then
//Compare //5 == 5 //true
console.log(c==a) //"5" ==5 //Convert string Value into Number and Then
//Compare //5 == 5 //true
console.log(a==d) //5==2 //false
console.log(a==e) //5=="4" //Convert string Value into Number and Then
//Compare //5==4 //false