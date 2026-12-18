"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
var ShoppingUtils;
(function (ShoppingUtils) {
    function calculateDiscount(amount, percentage) {
        if (amount < 0 || percentage < 0 || percentage > 100) {
            throw new Error("Invalid amount or discount percentage.");
        }
        return amount * percentage / 100;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    function calculateTotal(price, quantity) {
        return price * quantity;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    let orderCounter = 1000;
    function generateOrderId() {
        orderCounter++;
        return `ORD${orderCounter}`;
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));
