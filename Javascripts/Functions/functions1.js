
// Function:  Reusable block of code that perform certain task
// Types of Function:
// 1) Function Declaration
// 2) Function Expression
// 3) Anonymous Function
// 4) Arrow function
// 5) Callback function
// IIFE (Immediately invoked function expression)


// a) Function Declaration
// b) Function Declaration with parameter
// c) Function Declaration with return value
// d) Function Declaration with default value

//===============================================
// Function Declaration
// syntax: function functionname() {//code}
//===============================================

function greet()
{
   console.log("Welcome")
}

// call the function
// syntax: functionname()
greet()   //Welcome
greet()   //Welcome
greet()   //Welcome
greet()   //Welcome

//=====================================================================
// Function Declaration with parameter
// syntax: function functionname(Pararmeter1, Pararmeter2....) {//code}
// a and b : Parameters
// 10 and 20 : arguments
//=====================================================================

function addition(a,b)   //a=42  //b=undefined
{
    console.log(a+b)  //42+undefined =NaN
}

// call the function
// syntax: functionname(arguments1, arguments2....)
addition()
addition(42)
addition(10,20)  //30
addition(12,40) //52

//====================================================================
// Function Declaration with return value
// syntax: function functionname(Pararmeter1, Pararmeter2....) {//code}
//=====================================================================

function square(num)  //num=6
{
   return num*num  //return 36
}

// call the function
// syntax: functionname(arguments1, arguments2....)
let sqrt = square(5)   //25
console.log(sqrt)

let sqrt1 = square(6)  //36
console.log(sqrt1)

//====================================================================
// Function Declaration with default value
// syntax: function functionname(Pararmeter1=defaultvalue1, Pararmeter2=defaultvalue2....) {//code}
//====================================================================
function greetUser(name="Guest")  //name=Virat
{
   console.log(`Welcome ${name}`)  //Welcome Virat
}

// call the function
// syntax: functionname(arguments1, arguments2....)
greetUser()  //Welcome Guest
greetUser("Virat") //Welcome Virat