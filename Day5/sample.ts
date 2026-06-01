// Variable Declaration
let studentName: string = "Adarsha";
let age: number = 18;
let isStudent: boolean = true;

// Function
function greet(name: string): string {
    return `Hello, ${name}!`;
}

console.log(greet(studentName));

// Interface
interface Student {
    id: number;
    name: string;
    department: string;
}

// Object using Interface
const student: Student = {
    id: 101,
    name: "Adarsha",
    department: "Computer Science"
};

console.log(student);

// Class
class Person {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    display(): void {
        console.log(`Name: ${this.name}`);
    }
}

const person1 = new Person("Adarsha");
person1.display();

// Array
let marks: number[] = [85, 90, 78, 92];

marks.forEach((mark) => {
    console.log(mark);
});