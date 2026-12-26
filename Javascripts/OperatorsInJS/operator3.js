//Equal to (===) - Strong equality
/*Equal to (===)
• Compares both value and data type.
• Does not perform automatic type conversion.
• Both value and data type must be the same to return true.
*/
//==========================================
//===(Equal To and Type) : Strong Equality
//==========================================
let a= 5
let b= 5
let c= "5"
let d= 2
let e="4"
let studentname="Virat"
// First Check datatype and Then value
console.log(a===b) //5===5 //Datatype: Same // Value: Same --> true
console.log(a===c) //5==="5" //Datatype: Not Same // Value: Same -->false
console.log(c===a) //"5"===5 //Datatype: Not Same // Value: Same -->false
console.log(a===d) //5===2 //Datatype: Same //Value: Not Same-->false
console.log(a===e) //5==="4" //Datatype:Not Same // Value: Not Same-->false