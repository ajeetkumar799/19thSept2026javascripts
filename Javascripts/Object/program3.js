
//============================================================================
// Type-I: Object Declaration and Initialization/Assignment using object Literal
//============================================================================

// Objectname: Employee
// Key: firstName,lastName, age,CGPA,isPassed,greet,addition
// Value: Virat, Kohli, 37,7.5,true, Viraj,function(){},  (a,b)=>{}

// Object Method: Methods are functions which are stored in Object


let Employee ={

    firstName: "Virat",  
    lastName : "Kohli", 
    age : 37,
    CGPA: 7.5,
    isPassed : true,
    greet : function()
    {
        console.log("Good Morning")
    },
    addition : (a,b)=>{  //a=10   b=25

       let sum = a+b //35
       console.log(sum) //35
    }

}

console.log(Employee)


// call the Function
// Syntax: Objectname.keyname(args1,args2..) 
Employee.greet() //Good Morning
Employee.addition(10,25)  //35