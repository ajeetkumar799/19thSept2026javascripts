// Loop :
// 1) for loop
// 2) while loop
// 3) do while loop
// 4) for-in loop
// 5) for-of loop

//=======================
// Example-I: for loop
//=======================

// Print numbers form 1 to 3  // 1 2 3
// Syntax: for(starting condition; End Condition; increment/ decrement){ // Code}

      //i=1         1<=3         i=2
                   //2<=3        i=3
                   //3<=3        i=4
                   //4<=3
for(let i = 1;      i<=3;        i=i+1)
{
    console.log(i)  //1  2   3
}

console.log("-------------------------")


//=======================
// Example-II: for loop
//=======================
// Print numbers form 1 to 3  // 1 2 3

// Syntax: for(starting condition; End Condition; increment/ decrement){ // Code}

      //i=1         1<=3         i=2
                   //2<=3        i=3
                   //3<=3        i=4
                   //4<=3
for(let i = 1;      i<=3;        i++)
{
    console.log(i)  //1  2   3    
}