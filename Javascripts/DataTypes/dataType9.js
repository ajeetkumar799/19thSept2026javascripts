/*• Object: An Object is a non-primitive data type used to store multiple values in
the form of key-value pairs.
• Key (Property): The name used to identify the value.
• Value: The actual data stored for that key.
*/
// Non-Primitive Datatype: Object
//=================================
// Object : Object stores data in Key-Value pair
// Objectname: Employee
// Key(Property) :firstname,lastname,age,CGPA, ispassed
// Value: Virat,Kohli,30,7.5,true
let Employee = {
firstname : "Virat",
lastname : "Kohli",
age : 30, //32
CGPA : 7.5,
ispassed :true,
"Student Name" : "Rohit",
//Package : "20 LPA",
//BankBalance : 50000
}
console.log(Employee)

// Accesing Values by using Dot Notation
// Syntax: Objectname.keyname
console.log(Employee.firstname) //Virat
console.log(Employee.lastname) //Kohli
console.log(Employee.age) //30
console.log(Employee.CGPA) //7.5
console.log(Employee.ispassed) //true
//console.log(Employee.Student Name) // Error
console.log("--------------------------------------------")
// Accesing Values by using Bracket Notation
// Syntax: Objectname["keyname"]
console.log(Employee["firstname"]) //Virat

console.log(Employee["lastname"]) //Kohli
console.log(Employee["age"]) //30
console.log(Employee["CGPA"]) //7.5
console.log(Employee["ispassed"]) //true
console.log(Employee["Student Name"]) //Rohit
console.log("--------------------------------------------")
// Adding new Values to an Object
// Syntax: Objectname.keyname = Value
Employee.Package = "20 LPA"
console.log(Employee)
Employee.BankBalance = 50000
console.log(Employee)
console.log("--------------------------------------------")
// Updating Values of an Object
// Syntax: Objectname.keyname = UpdatedValue
Employee.age = 32
console.log(Employee)
console.log("--------------------------------------------")
// delete Values of an Object
// Syntax: delete Objectname.keyname
delete Employee.CGPA
console.log(Employee)