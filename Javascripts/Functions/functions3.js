// Function:  Reusable block of code that perform certain task
// Types of Function:
// 1) Function Declaration
// 2) Anonymous Function
// 3) Arrow function
// 4) Function Expression
// 5) Callback function
// 6) IIFE (Immediately invoked function expression)

// Arrow function: Without name as well as without function keyword

// a) Arrow function
// b) Arrow function with parameter
// c) Arrow function with return value
// d) Arrow function with default value

//===============================================
// Arrow function without Parameter
// syntax:let/var/const varaiblename= ()=>{//Code}
//===============================================

let greet = ()=>{
    console.log("Welcome") //Welcome
}

// call the function
//Syntax: variablename()
greet() //Welcome

//===============================================
// Arrow function with parameter
// syntax:let/var/const varaiblename= (Parameter1, parameter2....)=>{//Code}
//===============================================

let multiplication = (a,b)=>{  //a=5  b=25

    console.log(a*b) //125

}

// call the function
//Syntax: variablename(args1,args2...)
multiplication(5,25) //125

//===============================================
// Arrow function with return value
// syntax:let/var/const variablename = (Parameter1, parameter2....)=>{//Code}
//===============================================
let square = (num)=>{   //num=5
 
    return num*num  //return 25
}

// call the function
//Syntax: variablename(args1,args2...)
let sqrt = square(5)  //25
console.log(sqrt)

let sqrt1 = square(6)  //36
console.log(sqrt1)

//===============================================
//Arrow function with default value
// syntax:let/var/const variablename = (Parameter1=defaultvalue1, Parameter2=defaultvalue2....)=>{//Code}
//===============================================

let Studentinformation = (Sname="Rohit",RollNo=30)=>{  //Sname=KLRahul    RollNo=50

    console.log(`${Sname}----->${RollNo}`) //KLRahul----->50
}

// call the function
//Syntax: variablename(args1,args2...)
Studentinformation() //Rohit----->30
Studentinformation("Virat") //Virat----->30
Studentinformation("KLRahul",50)   //KLRahul----->50