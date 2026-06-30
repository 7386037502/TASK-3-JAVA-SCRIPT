
             //TASK 1

let employeeAge = Number(prompt("Enter Employee Age:"));
let idAvailable = confirm("Do you have Employee ID?");
let attendance = Number(prompt("Enter Attendance Percentage:"));

if (employeeAge >= 18 && idAvailable && attendance >= 75) {
    console.log("Access Granted");
} else {
    console.log("Access Denied");
}

         // TASK 2

let marks = prompt("Enter your marks:");
if (marks >= 90) {
    console.log("Grade A+");
} else if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 60) {
    console.log("Grade C");
} else {
    console.log("Fail");
}
         // TASK 3

let balance = 5000;
let withdraw = 3000;

if (withdraw <= balance && withdraw % 100 === 0) {
    balance = balance - withdraw;
    console.log("Transaction Successful");
    console.log("Remaining Balance : " + balance);
} else {
    console.log("Transaction Failed");
}

        // TASK 4
let choice = 4;

switch (choice) {
    case 1:
        console.log("You Ordered Pizza");
        break;

    case 2:
        console.log("You Ordered Burger");
        break;

    case 3:
        console.log("You Ordered Shawarma");
        break;

    case 4:
        console.log("You Ordered Biryani");
        break;

    case 5:
        console.log("You Ordered Juice");
        break;

    default:
        console.log("Invalid Choice");
}


         //  TASK 5

let price = 6000;
let premiumUser = true;

if (price > 5000 && premiumUser) {
    let discount = price * 20 / 100;
    console.log("Original Price :", price);
    console.log("Discount :", discount);
    console.log("Final Price :", price - discount);
} else {
    let discount = price * 10 / 100;
    console.log("Original Price :", price);
    console.log("Discount :", discount);
    console.log("Final Price :", price - discount);
}

         // TASK 6

for (let i = 1; i <= 30; i++) {
    console.log("Day " + i + " Present");
}


         ///  TASK 7

for (let i = 2; i <= 100; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}

            // TASK 8


let mobile = prompt("Enter Mobile Number");

if (
    mobile.length == 10 &&
    (mobile[0] == 6 ||
     mobile[0] == 7 ||
     mobile[0] == 8 ||
     mobile[0] == 9)
) {
    console.log("Valid Mobile Number");
} else {
    console.log("Invalid Mobile Number");
}

               //TASK 9


let cart = ["Milk", "Bread", "Egg", "Rice", "Oil"];

console.log("First Item :", cart[0]);
console.log("Last Item :", cart[4]);
console.log("Total Items :", cart.length);


           //TASK 10

let employee = {
    name: "Gajula Palli Sai Kiran",
    salary: 30000,
    department: "Development",
    experience: 2
};

console.log("Employee Name :", employee.name);
console.log("Department :", employee.department);
console.log("Experience :", employee.experience);


  
              //TASK 11
                 
let name = "Gajula Palli";
let id = 1045;
let department = "Development";

console.log(`Welcome ${name}`);
console.log(`Your Employee ID is EMP${id}`);
console.log(`Department : ${department}`);


            // TASK 12

let userName = prompt("Enter Your Name");
let age = prompt("Enter Your Age");

let terms = confirm("Do you accept Terms?");

if (terms) {
    alert("Registered Successfully");
} else {
    alert("Registration Cancelled");
}



              //TASK 13

let salary = 35000;
let increment = 15;

let amount = salary * increment / 100;
let newSalary = salary + amount;

console.log("Old Salary :", salary);
console.log("Increment Amount :", amount);
console.log("New Salary :", newSalary);


             //TASK 14

let burger = 150;
let pizza = 300;
let juice = 80;

let subtotal = burger + pizza + juice;
let gst = subtotal * 18 / 100;
let total = subtotal + gst;

console.log("Subtotal :", subtotal);
console.log("GST :", gst);
console.log("Grand Total :", total);


           //TASK 15
           let employees = [
    { name: "Rahul", status: "Present" },
    { name: "Arun", status: "Absent" },
    { name: "Kamal", status: "Present" },
    { name: "Priya", status: "Present" },
    { name: "Divya", status: "Absent" }
];

let present = 0;
let absent = 0;

for (let i = 0; i < employees.length; i++) {

    if (employees[i].status == "Present") {
        console.log(employees[i].name + " Present");
        present++;
    } else {
        console.log(employees[i].name + " Absent");
        absent++;
    }

}

console.log("Total Present :", present);
console.log("Total Absent :", absent);