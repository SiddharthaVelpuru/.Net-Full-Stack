"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    constructor(userId, name, email, products) {
        super(userId, name, email);
        this.products = products;
    }
    displayRole() {
        console.log(`${this.name} is an Admin.`);
        console.log(`Account Status: ${this.accountStatus}`);
    }
    addProduct(product) {
        const exists = this.products.some(item => item.getProductId() === product.getProductId());
        if (exists) {
            console.log("Product already exists.");
            return;
        }
        this.products.push(product);
        console.log("Product added successfully.");
    }
    updateProduct(productId, productName, price) {
        const product = this.products.find(item => item.getProductId() === productId);
        if (!product) {
            console.log("Product not found.");
            return;
        }
        product.setProductName(productName);
        product.setPrice(price);
        console.log("Product updated successfully.");
    }
    deleteProduct(productId) {
        const index = this.products.findIndex(item => item.getProductId() === productId);
        if (index === -1) {
            console.log("Product not found.");
            return;
        }
        this.products.splice(index, 1);
        console.log("Product deleted successfully.");
    }
}
exports.Admin = Admin;
