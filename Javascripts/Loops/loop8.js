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