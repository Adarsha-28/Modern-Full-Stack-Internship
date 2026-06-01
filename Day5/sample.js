"use strict";
// Variable Declaration
let studentName = "Adarsha";
let age = 18;
let isStudent = true;
// Function
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet(studentName));
// Object using Interface
const student = {
    id: 101,
    name: "Adarsha",
    department: "Computer Science"
};
console.log(student);
// Class
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    display() {
        console.log(`Name: ${this.name}`);
    }
}
const person1 = new Person("Adarsha");
person1.display();
// Array
let marks = [85, 90, 78, 92];
marks.forEach((mark) => {
    console.log(mark);
});
