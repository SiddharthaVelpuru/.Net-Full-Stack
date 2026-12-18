"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    constructor(productId, productName, price) {
        this.productId = productId;
        this.productName = productName;
        this.price = 0;
        this.setPrice(price);
    }
    getProductId() {
        return this.productId;
    }
    getProductName() {
        return this.productName;
    }
    getPrice() {
        return this.price;
    }
    setProductName(name) {
        if (name.trim() === "") {
            throw new Error("Product name cannot be empty.");
        }
        this.productName = name;
    }
    setPrice(price) {
        if (!Number.isFinite(price) || price < 0) {
            throw new Error("Price cannot be negative or invalid.");
        }
        this.price = price;
    }
    displayProduct() {
        console.log(`Product ID: ${this.productId}`);
        console.log(`Product Name: ${this.productName}`);
        console.log(`Price: ₹${this.price}`);
    }
}
exports.Product = Product;
