// let a="hello"
// let b=a/2;
// console.log(b)
// let c=2/a;
// console.log(b)

// let x=10
// x=20
// console.log(x)
var y=10
var y=20
y=30
let num=0n
let a
console.log(typeof num)

let xy=`A common reason parallel execution does not work in TestNG is 
that the suite configuration and framework design are not aligned with the c
hosen parallelization strategy. In your XML, you have configured parallel="tests", 
but there is only a single
 <test> tag present, which means TestNG has only one test container to execute and 
 therefore cannot create multiple parallel threads.
  To achieve true parallel execution with parallel="tests", you must have multiple <test>
  blocks. If you have only one test block containing multiple classes, then parallel="classes" 
  should be used instead. Similarly, if you want individual test methods to run concurrently,
   parallel="methods" along with an appropriate thread-count should be configured. Another 
   very common issue occurs in Selenium or Playwright frameworks when browser objects such as
    WebDriver, Browser, BrowserContext, or Page are declared as static and shared among all threads. 
    In such cases, even though TestNG creates multiple threads, all tests attempt to use the same browser
     instance, causing execution conflicts and making it appear as if tests are running sequentially. Proper 
     parallel execution requires thread-safe implementation using ThreadLocal objects so that each thread gets 
     its own browser session. Additionally, verify that your Maven Surefire Plugin configuration is not overriding 
     TestNG settings, ensure that your DataProvider methods are marked with parallel=true when data-driven parallel
      execution is expected, and print Thread.currentThread().getId() inside test methods to confirm whether multiple 
      threads are actually being created. Finally, check the TestNG reports and console logs carefully because they 
      often reveal whether the issue lies in the XML configuration, framework implementation, browser setup, or thread 
      management strategy`



