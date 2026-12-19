import { User } from "./User";
import { Product } from "./Product";
import { Order } from "./Order";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export class Customer extends User {
    private orders: Order[] = [];

    constructor(
        userId: number,
        name: string,
        email: string,
        private products: Product[]
    ) {
        super(userId, name, email);
    }

    public displayRole(): void {
        console.log(`${this.name} is a Customer.`);
        console.log(`Account Status: ${this.accountStatus}`);
    }

    public viewProducts(): void {
        console.log("\\nAvailable Products:");
        this.products.forEach(product => {
            product.displayProduct();
            console.log("--------------------");
        });
    }

    // Method overload signatures
    public placeOrder(productName: string): Order | undefined;
    public placeOrder(productName: string, quantity: number): Order | undefined;
    public placeOrder(productName: string, quantity: number, couponCode: string): Order | undefined;

    // Single implementation for all overloads
    public placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): Order | undefined {
        const product = this.products.find(
            item => item.getProductName().toLowerCase() === productName.toLowerCase()
        );

        if (!product) {
            console.log("Product not found.");
            return undefined;
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            console.log("Quantity must be a positive whole number.");
            return undefined;
        }

        const originalTotal = ShoppingUtils.calculateTotal(product.getPrice(), quantity);
        const discount = couponCode === "SAVE10"
            ? ShoppingUtils.calculateDiscount(originalTotal, 10)
            : 0;

        const order: Order = {
            orderId: ShoppingUtils.generateOrderId(),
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

    public getOrders(): Order[] {
        return [...this.orders];
    }
}
