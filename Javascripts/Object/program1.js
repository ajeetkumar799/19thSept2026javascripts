//============================================================================
// Type-I: Object Declaration and Initialization/Assignment using object literal
//============================================================================

let student = {

    name : "Virat",
    age: 25,
    course: "JavaScript"

}

console.log(student) //{ name: 'Virat', age: 25, course: 'JavaScript' }

//============================================================================
// Type-II: Object Declaration and Initialization/Assignment using constructor
//============================================================================

let employee = new Object() //{ }
console.log(employee) //{}

// Add data to an Object
// Syntax: Objectname.keyname = Value
employee.empName = "Rohit"    
console.log(employee) //{ empName: 'Rohit' }

employee.empAge = 35
console.log(employee)  //{ empName: 'Rohit', empAge: 35 }