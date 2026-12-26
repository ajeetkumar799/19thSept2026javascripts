// Function:  Reusable block of code that perform certain task
// Types of Function:
// 1) Function Declaration
// 2) Anonymous Function
// 3) Arrow function
// 4) Function Expression
// 5) Callback function
// 6) IIFE (Immediately invoked function expression)


// Anonymous Function : Function without name

// a) Anonymous Function without Parameter
// b) Anonymous Function with parameter
// c) Anonymous Function with return value
// d) Anonymous Function with default value

//===============================================
// Anonymous Function without Parameter
// syntax: let/var/const Variablename = function() {//code}
//===============================================

let Sample = function()
{
    console.log("We are learning Anonymous Function")
}

// Call the function
// Syntax: Variablename()
Sample()  //We are learning Anonymous Function


//===============================================
// Anonymous Function with Parameter
// syntax: let/var/const Variablename = function(Paramter1, Parameter2...) {//code}
//===============================================

let addition = function(x,y,z)  //x=10   y=20,  z=30
{
    console.log(x+y+z)  //60
}

// Call the function
// Syntax: Variablename(args1,args2,agrs3...)
addition(10,20,30)  //60
addition(10,20) //NaN

//===============================================
// Anonymous Function with return value
// syntax: let/var/const Variablename = function(Paramter1, Parameter2...) {//code}
//===============================================

let Sname = function(studentName)  //studentName=Rohit
{
    return studentName //return Rohit
}

// Call the function
// Syntax: Variablename(args1,args2,agrs3...)
let College = Sname("Rohit")  //Rohit
console.log(College)

//===============================================
// Anonymous Function with default value
// syntax: let/var/const Variablename = function(Paramter1=defaultvalue1, Parameter2=defaultvalue2...) {//code}
//===============================================

let StudentInfo = function(Sname ="Virat") //Sname ="Rohit"
{
    console.log(`Welcome ${Sname}`)  //Welcome Rohit
}
// Call the function
// Syntax: Variablename(args1,args2,agrs3...)
StudentInfo() //Welcome Virat
StudentInfo("Rohit") //Welcome Rohit