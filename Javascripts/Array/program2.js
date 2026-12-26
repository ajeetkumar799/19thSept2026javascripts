//===================================================================
// Example-I: Accessing, Modifying and Finding the Length of an Array
//===================================================================

                                  //Sharma       //50
let studentInformation = ["Virat","Rohit",'Rahul',20, true, null,undefined,{name:"Hardik"}, 123456789n, 76.45,[1,2,"test"]]
console.log(studentInformation)

// Modify array element
// Syntax: Arrayname[index] = updatedElement
studentInformation[1] = "Sharma"
console.log(studentInformation)

studentInformation[3] = 50
console.log(studentInformation)

// Check length of an array
console.log(studentInformation.length) //11