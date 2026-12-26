//======================
// DataType: BigInt
//======================

// If you want to deal with bigger number then we should go for bigInt

let num1 = 90071992547409881n
console.log(num1)
console.log(typeof num1) // Number 
console.log(num1 + 5)  //9007199254740992 + 5 =  9007199254740996

let num2 = 9007199254740992n
console.log(num2)
console.log(typeof num2) // bigint
console.log(num2 + 5n)  //9007199254740992n + 5n = 9007199254740997n

let num3 = 940992n
console.log(num3)
console.log(typeof num3) // bigint
console.log(num3 + 5n)  //940997n