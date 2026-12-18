import { Product } from "./models/Product";
import { Admin } from "./models/Admin";
import { Customer } from "./models/Customer";
import { Storage } from "./generics/Storage";
import { Order } from "./models/Order";

console.log("===== ONLINE SHOPPING MANAGEMENT SYSTEM =====");

// Shared product list used by Admin, Customer and generic storage.
const products: Product[] = [
    new Product(1, "Laptop", 50000),
    new Product(2, "Mobile", 20000),
    new Product(3, "Headphones", 2000)
];

const productStorage = new Storage<Product>(products);
const customerStorage = new Storage<Customer>();
const orderStorage = new Storage<Order>();

const admin = new Admin(101, "Rahul", "rahul@example.com", products);
const customer = new Customer(201, "Arun", "arun@example.com", products);

customerStorage.addItem(customer);

console.log("\\n===== LOGIN =====");
admin.login();
customer.login();

console.log("\\n===== USER ROLES =====");
admin.displayRole();
customer.displayRole();

console.log("\\n===== ADMIN OPERATIONS =====");
admin.addProduct(new Product(4, "Keyboard", 1500));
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
