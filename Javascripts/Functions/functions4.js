
// Function Expression : Write any function but store it in a variable

//===============================================
// Convert Function Declaration without Parameter into Function Expression
// syntax: function functionname() {//code}
//===============================================

let greet = function meassage()
{
    console.log("Welcome") //Welcome
}

// call the function
//Syntax: variablename()
greet()  //Welcome


//=====================================================================
// Convert Function Declaration with parameter into Function Expression
// syntax: function functionname(Pararmeter1, Pararmeter2....) {//code}
// a and b : Parameters
// 10 and 20 : arguments
//=====================================================================

let sum = function addition(a,b)   //a=10  //b=40
{
    console.log(a+b)  //50
}

// call the function
//Syntax: variablename(args1,args2...)
sum(10,40) //50


//====================================================================
//Convert Function Declaration with return value into Function Expression
// syntax: function functionname(Pararmeter1, Pararmeter2....) {//code}
//=====================================================================

let sqrt = function square(num)  //num=10
{
   return num*num  //return 100
}

// call the function
//Syntax: variablename(args1,args2...)
let result = sqrt(10)  //100
console.log(result)


//====================================================================
//Convert Function Declaration with default value into Function Expression
// syntax: function functionname(Pararmeter1=defaultvalue1, Pararmeter2=defaultvalue2....) {//code}
//====================================================================
let AppUser = function greetUser(name="Guest")  //name=Hardik
{
   console.log(`Welcome ${name}`)  //Welcome Hardik
}

// call the function
//Syntax: variablename(args1,args2...)
AppUser() //Welcome Guest
AppUser("Hardik") //Welcome Hardik