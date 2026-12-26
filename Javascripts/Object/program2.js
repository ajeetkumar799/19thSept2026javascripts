//============================================================================
// Type-I: Object Declaration and Initialization/Assignment using object Literal
//============================================================================

// Objectname: Employee
// Key: firstName,lastName, age,CGPA,isPassed, "student Name",city,empID
// Value: Virat, Kohli, 37,7.5,true, Viraj,empID,PU-1020


let Employee ={

    firstName: "Virat",  //Rohit
    lastName : "Kohli", //Sharma
    age : 37,
    CGPA: 7.5,
    isPassed : true,
    "student Name": "Viraj"
    // city: "Mumbai",
    // empID: "PU-1020"
}

console.log(Employee)

// Accessing Values by using Dot Notation
// Syntax: Objectname.keyname
console.log(Employee.firstName) //Virat
console.log(Employee.lastName) //Kohli
console.log(Employee.age) //37
console.log(Employee.CGPA)  //7.5
console.log(Employee.isPassed) //true

console.log("--------------------------------------")

// Accessing Values by using Bracket Notation
// Syntax: Objectname["keyname"]

console.log(Employee["firstName"]) //Virat
console.log(Employee["lastName"]) //Kohli
console.log(Employee["age"]) //37
console.log(Employee["CGPA"])  //7.5
console.log(Employee["isPassed"]) //true
console.log(Employee["student Name"]) //Viraj

// Update Information of an Object
// Syntax: Objectname.keyname = UpdatedValue
Employee.firstName = "Rohit"
console.log(Employee)

Employee.lastName = "Sharma"
console.log(Employee)

// Add Information to an Object
// Syntax: Objectname.keyname = Value
Employee.city = "Mumbai"
console.log(Employee)

Employee.empID = "PU-1020"
console.log(Employee)


// Delete Information from an Object
//Syntax: delete Objectname.keyname
delete Employee.empID
console.log(Employee)