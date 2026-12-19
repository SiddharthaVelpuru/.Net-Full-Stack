export {};

// Single Inheritance: Person -> Student
// The supplied reference does not contain a separate single-inheritance diagram.
// This uses the same Person and Student classes shown in the multilevel diagram.

class Person {
    constructor(public name: string, public age: number) {}

    displayPerson(): void {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}

class Student extends Person {
    constructor(
        name: string,
        age: number,
        public rollNo: number,
        public course: string
    ) {
        super(name, age);
    }

    attendClass(): void {
        console.log(`${this.name} (Roll No: ${this.rollNo}) is attending ${this.course} class.`);
    }
}

const student = new Student("Arun", 20, 101, "Computer Science");
student.displayPerson();
student.attendClass();
