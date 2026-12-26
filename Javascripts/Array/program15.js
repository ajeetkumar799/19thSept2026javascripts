//=========================================================================
// Array Methods: Splice() : Add/remove/replace element from any position
//=========================================================================

let feature = ["Login","Search","Cart","Checkout","Logout"]
console.log(feature) //[ 'Login', 'Search', 'Cart', 'Checkout', 'Logout' ]
//syntax: arrayname.splice(startindex,deletecount,item1,item2...)
let deleted_element = feature.splice(2,1) //[ 'Login', 'Search', 'Checkout', 'Logout' ]
console.log(deleted_element) //[ 'Cart' ]
console.log(feature) //[ 'Login', 'Search', 'Checkout', 'Logout' ]

// Removing Multiple elements
let Fruits = ["Apple", "Mango", "Banana", "Grapes", "Watermelon","Kiwi"]
console.log(Fruits) //[ 'Apple', 'Mango', 'Banana', 'Grapes', 'Watermelon', 'Kiwi' ]
//syntax: arrayname.splice(startindex,deletecount,item1,item2...)
let deleted_fruits = Fruits.splice(1,2) //"Mango", "Banana"
console.log(deleted_fruits) //[ 'Mango', 'Banana' ]
console.log(Fruits) //[ 'Apple', 'Grapes', 'Watermelon', 'Kiwi' ]

// Add without removing/deleting
let numbers =[4,6,1,78,56,24]
console.log(numbers)  //[ 4, 6, 1, 78, 56, 24 ]
//syntax: arrayname.splice(startindex,deletecount,item1,item2...)
numbers.splice(3,0,100) //[ 4, 6, 1, 100, 78, 56, 24 ]
console.log(numbers)

// Remove 1 item and add 1 item
let name1 = ["Rahul", "Virat", "Rohit"]
console.log(name1) //[ 'Rahul', 'Virat', 'Rohit' ]
//syntax: arrayname.splice(startindex,deletecount,item1,item2...)
name1.splice(1,1,"Pant") //[ 'Rahul', 'Pant', 'Rohit' ]
console.log(name1)

// Add multiple elements and remove multiple elements
let studentName = ["Harish","Viraj","Mangesh","Rahul","Ritesh"]
console.log(studentName) //[ 'Harish', 'Viraj', 'Mangesh', 'Rahul', 'Ritesh' ]
//syntax: arrayname.splice(startindex,deletecount,item1,item2...)
let deleted_Students = studentName.splice(2,2,"Hardik","Ravindra","Sanju")  
console.log(deleted_Students) //[ 'Mangesh', 'Rahul' ]
console.log(studentName) //[ 'Harish', 'Viraj', 'Hardik', 'Ravindra', 'Sanju', 'Ritesh' ]