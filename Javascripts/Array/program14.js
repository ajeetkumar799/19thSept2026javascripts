//=================================================================
// Array Methods: concat(): Merge multiple array into single array
//=================================================================

let arr1=[1,2]
let arr2=[3,4]
let arr3=[5,6]
let executionLog =['Step1','Step2','Step3']

// conacting 2 arrays
console.log(arr1.concat(arr2))  //[1,2,3,4]

//conacting Multiple arrays
console.log(arr1.concat(arr2,arr3)) //[1,2,3,4,5,6]

//conacting Multiple arrays
console.log(arr1.concat(arr2,arr3,executionLog)) //[ 1, 2, 3, 4, 5, 6, 'Step1', 'Step2', 'Step3' ]