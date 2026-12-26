function demo(a, b = 2) {
  //let num = a + b;
  num = a + b;
  //return num;
}
//console.log(num)
//let y=demo(10);
demo(10);
//console.log("------------------"+y)

//Arrow function
let test = () => {
  console.log("hello");
};
test();
console.log("------------------------------");
// anonymous functions
let demo1 = function (a, b) {
  return a + b;
};
let x=demo1(10, 20);
console.log(x)
