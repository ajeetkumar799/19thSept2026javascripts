//==============================
// Nested Objects
//==============================

let Employee = {

    name: "Rohit",
    department :"QA",
    address : {
        city : "Pune",
        state: "MH",
        zip: 416234
    },
    skill : {
        primary: "JavaScript",
        secondary : "Playwright"
    }

}

console.log(Employee)

// Accessing Values by using Dot Notation
console.log(Employee.name)  //Rohit
console.log(Employee.department) //QA
console.log(Employee.address)  //{ city: 'Pune', state: 'MH', zip: 416234 }
console.log(Employee.address.city)  //Pune
console.log(Employee.address.state) //MH
console.log(Employee.address.zip) //416234
console.log(Employee.skill)  //{ primary: 'JavaScript', secondary: 'Playwright' }
console.log(Employee.skill.primary)  //JavaScript
console.log(Employee.skill.secondary) //Playwright