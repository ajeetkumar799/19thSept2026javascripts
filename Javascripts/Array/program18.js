
//==================================
// Storing Functions Inside an Array
//==================================

let arr =[

    function()
    {
        console.log("Hi")
    },

    function()
    {
        console.log("Hello")
    },

    ()=>
    {
        console.log("Arrow function")
    },

    (a,b)=>   //a=10  //b=20
    {
        return a+b;  //return 30
    }

]

//Accessing functions using array indexes
console.log(arr[0])
console.log(arr[1])
console.log(arr[2])
console.log(arr[3])

// Calling functions using array indexes
arr[0](); //Hi
arr[1](); //Hello
arr[2](); //Arrow function
let sum = arr[3](10,20);  
console.log(sum) //30