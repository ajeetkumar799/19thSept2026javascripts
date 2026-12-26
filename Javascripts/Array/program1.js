//===================================================
// Example-I: Accessing Array Element
//====================================================

let studentInformation = ["Virat","Rohit",'Rahul',20, true, null,undefined,{name:"Hardik"}, 123456789n, 76.45,[1,2,"test"]]

// Accessing Array Element
console.log(studentInformation)
console.log(studentInformation[0]) //Virat
console.log(studentInformation[1]) //Rohit
console.log(studentInformation[2]) //Rahul
console.log(studentInformation[3]) //20
console.log(studentInformation[4]) //true
console.log(studentInformation[5]) //null
console.log(studentInformation[6]) //undefined
console.log(studentInformation[7]) //{ name: 'Hardik' }
console.log(studentInformation[8]) //123456789n
console.log(studentInformation[9]) //76.45
console.log(studentInformation[10]) //[ 1, 2, 'test' ]
console.log(studentInformation[10][1]) //[1,2,"test"]  //2
console.log(studentInformation[10][2]) //[1,2,"test"]  //test
console.log(studentInformation[7].name) //{ name: 'Hardik' }.name //Hardik


console.log("------------------------------------")
//===================================================
// Example-II: Accessing Array Element
//====================================================

let StudentInfo = new Array("KL Rahul", "Ravindra", 46, null, {name:"Ajinkya"})
console.log(StudentInfo) //[ 'KL Rahul', 'Ravindra', 46, null, { name: 'Ajinkya' } ]

console.log(StudentInfo[0])
console.log(StudentInfo[1])
console.log(StudentInfo[2])
console.log(StudentInfo[3])
console.log(StudentInfo[4])