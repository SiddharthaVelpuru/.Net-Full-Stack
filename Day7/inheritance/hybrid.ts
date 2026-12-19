export {};

// Hybrid Inheritance
// Diagram 1: University Management System
// Person is the parent of Student and Teacher.
// ResearchStudent extends Student and implements Researcher.

class Person {
    constructor(public name: string, public age: number) {}

    displayDetails(): void {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}

class Student extends Person {
    constructor(name: string, age: number, public rollNo: number) {
        super(name, age);
    }

    attendClass(): void {
        console.log(`${this.name} is attending class.`);
    }
}

class Teacher extends Person {
    constructor(name: string, age: number, public subject: string) {
        super(name, age);
    }

    teach(): void {
        console.log(`${this.name} teaches ${this.subject}.`);
    }
}

interface Researcher {
    conductResearch(): void;
}

class ResearchStudent extends Student implements Researcher {
    constructor(
        name: string,
        age: number,
        rollNo: number,
        public researchTopic: string
    ) {
        super(name, age, rollNo);
    }

    submitThesis(): void {
        console.log(`Thesis submitted on "${this.researchTopic}".`);
    }

    conductResearch(): void {
        console.log(`Research is being conducted on "${this.researchTopic}".`);
    }
}

console.log("UNIVERSITY MANAGEMENT SYSTEM");
const student = new Student("Ravi", 20, 11);
student.displayDetails();
student.attendClass();

const teacher = new Teacher("Meera", 35, "Computer Science");
teacher.displayDetails();
teacher.teach();

const researcher = new ResearchStudent("Kiran", 24, 21, "Machine Learning");
researcher.displayDetails();
researcher.attendClass();
researcher.conductResearch();
researcher.submitThesis();

// Diagram 2: E-Commerce Application

class User {
    constructor(public userId: number, public name: string) {}

    login(): void {
        console.log(`${this.name} logged in.`);
    }

    logout(): void {
        console.log(`${this.name} logged out.`);
    }
}

class Customer extends User {
    constructor(userId: number, name: string) {
        super(userId, name);
    }

    placeOrder(): void {
        console.log(`${this.name} placed an order.`);
    }

    viewOrders(): void {
        console.log(`${this.name} is viewing orders.`);
    }
}

class Seller extends User {
    constructor(userId: number, name: string) {
        super(userId, name);
    }

    addProduct(): void {
        console.log(`${this.name} added a product.`);
    }

    manageProducts(): void {
        console.log(`${this.name} is managing products.`);
    }
}

class PremiumCustomer extends Customer {
    constructor(
        userId: number,
        name: string,
        public discount: number
    ) {
        super(userId, name);
    }

    applyDiscount(): void {
        console.log(`${this.discount}% discount applied.`);
    }
}

interface Payable {
    makePayment(): void;
}

class PremiumBuyer extends PremiumCustomer implements Payable {
    constructor(
        userId: number,
        name: string,
        discount: number,
        public membership: string
    ) {
        super(userId, name, discount);
    }

    buyProduct(): void {
        console.log(`${this.name} bought a product with ${this.membership} membership.`);
    }

    makePayment(): void {
        console.log(`${this.name} completed the payment.`);
    }
}

console.log("\nE-COMMERCE APPLICATION");
const customer = new Customer(101, "Asha");
customer.login();
customer.placeOrder();
customer.viewOrders();
customer.logout();

const seller = new Seller(201, "Vikram");
seller.addProduct();
seller.manageProducts();

const premiumBuyer = new PremiumBuyer(301, "Nisha", 15, "Gold");
premiumBuyer.login();
premiumBuyer.applyDiscount();
premiumBuyer.buyProduct();
premiumBuyer.makePayment();
premiumBuyer.logout();
