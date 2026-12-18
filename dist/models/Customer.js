"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const ShoppingUtils_1 = require("../utils/ShoppingUtils");
class Customer extends User_1.User {
    constructor(userId, name, email, products) {
        super(userId, name, email);
        this.products = products;
        this.orders = [];
    }
    displayRole() {
        console.log(`${this.name} is a Customer.`);
        console.log(`Account Status: ${this.accountStatus}`);
    }
    viewProducts() {
        console.log("\\nAvailable Products:");
        this.products.forEach(product => {
            product.displayProduct();
            console.log("--------------------");
        });
    }
    // Single implementation for all overloads
    placeOrder(productName, quantity = 1, couponCode) {
        const product = this.products.find(item => item.getProductName().toLowerCase() === productName.toLowerCase());
        if (!product) {
            console.log("Product not found.");
            return undefined;
        }
        if (!Number.isInteger(quantity) || quantity <= 0) {
            console.log("Quantity must be a positive whole number.");
            return undefined;
        }
        const originalTotal = ShoppingUtils_1.ShoppingUtils.calculateTotal(product.getPrice(), quantity);
        const discount = couponCode === "SAVE10"
            ? ShoppingUtils_1.ShoppingUtils.calculateDiscount(originalTotal, 10)
            : 0;
        const order = {
            orderId: ShoppingUtils_1.ShoppingUtils.generateOrderId(),
            productName: product.getProductName(),
            quantity,
            totalAmount: originalTotal - discount,
            ...(couponCode ? { couponCode } : {})
        };
        this.orders.push(order);
        console.log("\\nOrder placed successfully!");
        console.log(`Order ID: ${order.orderId}`);
        console.log(`Product: ${order.productName}`);
        console.log(`Quantity: ${order.quantity}`);
        console.log(`Original Amount: ₹${originalTotal}`);
        console.log(`Discount: ₹${discount}`);
        console.log(`Final Amount: ₹${order.totalAmount}`);
        if (couponCode) {
            console.log(`Coupon Code: ${couponCode}`);
        }
        return order;
    }
    getOrders() {
        return [...this.orders];
    }
}
exports.Customer = Customer;
