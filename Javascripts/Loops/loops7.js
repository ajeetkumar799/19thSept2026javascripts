//===============================
// for-in loop: Used for Array
//==============================

let Fruits = ["Apple","Banana","Mango"]

        //2                   //0     //1       //2
for(let ind in Fruits)  // ["Apple","Banana","Mango"]
{
    console.log(`${ind}--${Fruits[ind]}`)  
}

//0--Apple
//1--Banana
//2--Mango

console.log("-------------------------------------")
//===============================
// for-in loop: Used for String 
//===============================
let str ="Hello"

console.log(str[0])
console.log(str[1])
console.log(str[2])
console.log(str[3])
console.log(str[4])

console.log("-------------------------------------")
         //4
for(let index in str)  //"H  e   l   l    o"
{
    console.log(str[index])  // str[4]   H  e  l   l  o
}


//=================================
// for-in loop: Used for Object
//=================================
let person = {

    name: "Virat",
    age: 37,
    percentage : 78.9

}

    //percentage
for(let X in person)  //name   age     percentage
{
    console.log(`${X}---->${person[X]}`) 
}

// name--->Virat
// age---->37
// percentage----> 78.9