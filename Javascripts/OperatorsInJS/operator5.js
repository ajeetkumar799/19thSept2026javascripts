//======================================================================
// Comparison Operator: !==(Not equal to and Type) : Strong Inequality
//======================================================================

let a= 5
let b= 5
let c= "5" 
let d= 2
let e="4"
let studentname="Virat"

// First Check Datatype and Then compare Value
console.log(a!==b)  //5 !== 5   //Datatype: Same        //Value: Same  -->false
console.log(a!==c)  //5 !== "5" //Datatype : Not Same   //Value: Same --> true
console.log(a!==d)  //5 !== 2  //Datatype: Same   //Value: Not Same--> true
console.log(a!==e) // 5!== "4" // //Datatype : Not Same //Value: Not Same--> true