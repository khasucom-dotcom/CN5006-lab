function EmployeeInfo(name, Salary)
{
  console.log("Welcome " + name + " Your monthly Salary is " + Salary);
}

// Display current date and time
const currentDateTime = new Date();
console.log("This is my first program");
console.log("Program run on : " + currentDateTime.toLocaleString());

var EmpName = "Bikram Khasu";
var EmpSalary = 50000;

// Calling the function
EmployeeInfo(EmpName, EmpSalary);

// Exercise 2: arrow function with three parameters
const EmpSkills = (skills, StudentID, LabGrp) => {
  console.log("Student ID " + StudentID + " Expert in " + skills);
  console.log("GROUP C", LabGrp);
};

EmpSkills("Java", "3088162", "GROUP 14");

// Exercise 3: using local modules
const student = require('./StudentInfo');
const person = require('./Person');

// getName is a function, so we use ()
console.log("Student Name: " + student.getName());
console.log(student.Location());

// dob is a variable, so NO ()
console.log(student.dob);

console.log("grade is " + student.Studentgrade(55));

const person1 = new person("Jim", 25, "myemail@gmail.com");
console.log("using Person Module", person1.getPersonInfo());

console.log("Program ended");

// Exercise 4: Node.js core modules
const os = require("os");
const util = require("util");

console.log("temporary directory: " + os.tmpdir());
console.log("hostname: " + os.hostname());
console.log("OS: " + os.platform() + " release: " + os.release());
console.log("Uptime: " + (os.uptime() / 3600).toFixed(2) + " hours");
console.log("userInfo: " + util.inspect(os.userInfo()));
console.log("Memory: " + (os.totalmem() / 1000000000).toFixed(2) + " GB");
console.log("Free: " + (os.freemem() / 1000000000).toFixed(2) + " GB");
console.log("CPU: " + util.inspect(os.cpus()));
console.log("Network: " + util.inspect(os.networkInterfaces()));
console.log("program end");