//=========================================================================
//  Example-II : Get all the Keys and values of an Object using for-in Loop
//==========================================================================

let person = {

    name: "Virat",
    age:37,
    percentage: 78.90

}


//for in loop
       //percentage
for(let X in person)  //name  //age  //percentage
{
    console.log(`${X}----> ${person[X]}`)   //name--->Virat
                                            //age---->37
                                            //percentage---->78.90
}