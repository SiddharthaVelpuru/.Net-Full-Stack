// Single Inheritance: Person -> Student
// The supplied reference does not contain a separate single-inheritance diagram.
// This uses the same Person and Student classes shown in the multilevel diagram.
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayPerson() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}
class Student extends Person {
    rollNo;
    course;
    constructor(name, age, rollNo, course) {
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }
    attendClass() {
        console.log(`${this.name} (Roll No: ${this.rollNo}) is attending ${this.course} class.`);
    }
}
const student = new Student("Arun", 20, 101, "Computer Science");
student.displayPerson();
student.attendClass();
export {};
