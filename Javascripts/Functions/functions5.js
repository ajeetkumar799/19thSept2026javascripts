//=======================================================
// Example-I: Callback function
// We require 2 function
// A function is passed as an argument to another function
//======================================================

function greet(name)  //name = Rahul
{
    console.log(`Hello ${name}`) 
}

function processUser(clb)   //clb = greet
{ 
    clb("Rahul")  //greet("Rahul")
}

processUser(greet)  //Hello Rahul
