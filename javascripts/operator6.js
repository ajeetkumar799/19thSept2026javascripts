//================================================
// Comparison Operator: Operator:  < , > , <= , >=
//================================================

let a1=10
let b1=15
let c1=10
let d1=5
let e1= true
let f1=false

console.log(a1>b1) //10>15 : false
console.log(a1<b1) //10<15 :true
console.log(a1>d1) //10>5 : true
console.log(a1<d1) //10<5 : false

console.log("-----------------------------------------------------------------")

console.log(a1>=b1) //10>=15   1) 10>15: false   OR   2) 10=15 :false -->false
console.log(a1<=b1) //10<=15   2) 10<15: true    OR   2) 10=15:false --> true
console.log(a1>=d1) //10>=5    1) 10>5 : true    OR   2) 10=5: false -->true
console.log(a1<=d1) //10<=5    1) 10<5 : false   OR   2) 10=5 :false -->false