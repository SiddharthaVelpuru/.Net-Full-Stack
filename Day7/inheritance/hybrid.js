// Hybrid Inheritance
// Diagram 1: University Management System
// Person is the parent of Student and Teacher.
// ResearchStudent extends Student and implements Researcher.
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayDetails() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}
class Student extends Person {
    rollNo;
    constructor(name, age, rollNo) {
        super(name, age);
        this.rollNo = rollNo;
    }
    attendClass() {
        console.log(`${this.name} is attending class.`);
    }
}
class Teacher extends Person {
    subject;
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }
    teach() {
        console.log(`${this.name} teaches ${this.subject}.`);
    }
}
class ResearchStudent extends Student {
    researchTopic;
    constructor(name, age, rollNo, researchTopic) {
        super(name, age, rollNo);
        this.researchTopic = researchTopic;
    }
    submitThesis() {
        console.log(`Thesis submitted on "${this.researchTopic}".`);
    }
    conductResearch() {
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
    userId;
    name;
    constructor(userId, name) {
        this.userId = userId;
        this.name = name;
    }
    login() {
        console.log(`${this.name} logged in.`);
    }
    logout() {
        console.log(`${this.name} logged out.`);
    }
}
class Customer extends User {
    constructor(userId, name) {
        super(userId, name);
    }
    placeOrder() {
        console.log(`${this.name} placed an order.`);
    }
    viewOrders() {
        console.log(`${this.name} is viewing orders.`);
    }
}
class Seller extends User {
    constructor(userId, name) {
        super(userId, name);
    }
    addProduct() {
        console.log(`${this.name} added a product.`);
    }
    manageProducts() {
        console.log(`${this.name} is managing products.`);
    }
}
class PremiumCustomer extends Customer {
    discount;
    constructor(userId, name, discount) {
        super(userId, name);
        this.discount = discount;
    }
    applyDiscount() {
        console.log(`${this.discount}% discount applied.`);
    }
}
class PremiumBuyer extends PremiumCustomer {
    membership;
    constructor(userId, name, discount, membership) {
        super(userId, name, discount);
        this.membership = membership;
    }
    buyProduct() {
        console.log(`${this.name} bought a product with ${this.membership} membership.`);
    }
    makePayment() {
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
export {};
