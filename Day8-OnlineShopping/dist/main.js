"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Product_1 = require("./models/Product");
const Admin_1 = require("./models/Admin");
const Customer_1 = require("./models/Customer");
const Storage_1 = require("./generics/Storage");
console.log("===== ONLINE SHOPPING MANAGEMENT SYSTEM =====");
// Shared product list used by Admin, Customer and generic storage.
const products = [
    new Product_1.Product(1, "Laptop", 50000),
    new Product_1.Product(2, "Mobile", 20000),
    new Product_1.Product(3, "Headphones", 2000)
];
const productStorage = new Storage_1.Storage(products);
const customerStorage = new Storage_1.Storage();
const orderStorage = new Storage_1.Storage();
const admin = new Admin_1.Admin(101, "Rahul", "rahul@example.com", products);
const customer = new Customer_1.Customer(201, "Arun", "arun@example.com", products);
customerStorage.addItem(customer);
console.log("\\n===== LOGIN =====");
admin.login();
customer.login();
console.log("\\n===== USER ROLES =====");
admin.displayRole();
customer.displayRole();
console.log("\\n===== ADMIN OPERATIONS =====");
admin.addProduct(new Product_1.Product(4, "Keyboard", 1500));
admin.updateProduct(2, "Smartphone", 25000);
admin.deleteProduct(3);
console.log("\\n===== CUSTOMER PRODUCT VIEW =====");
customer.viewProducts();
console.log("\\n===== CUSTOMER ORDERS =====");
const order1 = customer.placeOrder("Laptop");
const order2 = customer.placeOrder("Smartphone", 2);
const order3 = customer.placeOrder("Keyboard", 2, "SAVE10");
[order1, order2, order3].forEach((order) => {
    if (order) {
        orderStorage.addItem(order);
    }
});
console.log("\\n===== GENERIC STORAGE =====");
console.log("Products:", productStorage.getAllItems().map(p => p.getProductName()));
console.log("Customers:", customerStorage.getAllItems().map(c => c.name));
console.log("Orders:", orderStorage.getAllItems());
console.log("\\n===== APPLICATION COMPLETED =====");
