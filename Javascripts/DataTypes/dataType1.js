/*
There are seven typses of primitive data types in js
1.Number
2.String
3.Boolean
4.Undefined
5.Null
6.BigInt
7.Symbol
There are three non primitive data types-
1.Object
2.Array
3.Functions
*/

//===========================
// DataType: String
//==========================

// String : Single/Multiple character + numbers+ special symbols + space
// String can be declared in Double quote, Single quote, Backticks

// Step-I : Variable Declaration and Assignment/Initialization
// Case-I: Using Double quote
let firstName = "Virat"
console.log(firstName) //Virat
console.log(typeof firstName)


// Step-I : Variable Declaration and Assignment/Initialization
// Case-II: Using Single quote
let lastName = 'Kohli'
console.log(lastName) //Kohli
console.log(typeof lastName)

// Step-I : Variable Declaration and Assignment/Initialization
// Case-III: Using Backticks 
let grade1 = `A`
console.log(grade1) //A
console.log(typeof grade1)


// Case-IV: Using Double quote
let grade2= "B"
console.log(grade2) //B
console.log(typeof grade2)

// Step-I : Variable Declaration and Assignment/Initialization
// Case-V: Using Single quote
let ScootyNumber = 'MH12 UI 1234'
console.log(ScootyNumber) //MH12 UI 1234
console.log(typeof ScootyNumber)

// Step-I : Variable Declaration and Assignment/Initialization
// Case-VI: Using Backticks 
let paragraph = `Build a successful career with Velocity Corporate Training Center (VCTC Pune), one of the best IT training institutes in India. We provide job-oriented IT courses in AI, Data Science, Software Testing, Full Stack Development, Cloud & DevOps, Salesforce, Cyber Security, and more. Learn from industry expert trainers, gain practical experience through live projects & hands-on training, earn IT certification courses, and benefit from dedicated 
placement assistance to become job-ready`
console.log(paragraph)
console.log(typeof paragraph)


// Use of Backticks for dynamic values
let StudentFN = "Rohit"
let StudentLN = "Sharma"
console.log(`Hi..Hello ${StudentFN} ${StudentLN}`)  //Hi..Hello Rohit Sharma