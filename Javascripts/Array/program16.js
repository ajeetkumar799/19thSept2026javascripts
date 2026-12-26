//====================================================
// Array Method: Slice() : Extract portion of an array
//====================================================

let feature = ["Login","Search","Cart","Checkout","Logout"]
console.log(feature) //[ 'Login', 'Search', 'Cart', 'Checkout', 'Logout' ]

// Slice() : Extract portion of an array
// syntax: arrayname.slice(startindex, endindex) 
// startindex --> include
// endindex-- > exclude

console.log(feature.slice(1,4))  // [ 'Search', 'Cart', 'Checkout' ]  //1 2 3
console.log(feature.slice(0,3)) // [ 'Login', 'Search', 'Cart' ] //0 1 2
console.log(feature.slice(1)) // ['Search', 'Cart', 'Checkout', 'Logout' ]
console.log(feature.slice()) //[ 'Login', 'Search', 'Cart', 'Checkout', 'Logout' ]
console.log(feature.slice(3,100)) //['Checkout', 'Logout' ]  //3 4 5 6...   99