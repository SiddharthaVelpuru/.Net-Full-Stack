// Multilevel Inheritance: Person -> Student -> GraduateStudent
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
        console.log(`${this.name} is attending ${this.course} class.`);
    }
}
class GraduateStudent extends Student {
    researchTopic;
    constructor(name, age, rollNo, course, researchTopic) {
        super(name, age, rollNo, course);
        this.researchTopic = researchTopic;
    }
    submitThesis() {
        console.log(`${this.name} submitted the thesis on "${this.researchTopic}".`);
    }
    publishPaper() {
        console.log(`${this.name} published a research paper on "${this.researchTopic}".`);
    }
}
const graduateStudent = new GraduateStudent("Ananya", 23, 501, "Computer Science", "Artificial Intelligence");
graduateStudent.displayPerson();
console.log(`Roll No: ${graduateStudent.rollNo}, Course: ${graduateStudent.course}`);
graduateStudent.attendClass();
graduateStudent.submitThesis();
graduateStudent.publishPaper();
export {};
