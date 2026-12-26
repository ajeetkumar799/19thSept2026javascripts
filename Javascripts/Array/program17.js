//=====================================================================
// Array Method: at() : access element using negative and positive index
// Positive Index: Left to Right
// Negative Index: Right to left
//=====================================================================

// Positive Index:  0     1     2      3     4    (Left to Right)
//                 [10,   20,   30,    40,   50]
// Negative Index:  -5    -4    -3     -2    -1  (Right to Left)

let data = [10,20,30,40,50]

console.log(data.at(0)) //10
console.log(data.at(-5)) //10
console.log(data.at(2))  //30
console.log(data.at(-2)) //40