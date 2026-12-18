export namespace ShoppingUtils {
    export function calculateDiscount(amount: number, percentage: number): number {
        if (amount < 0 || percentage < 0 || percentage > 100) {
            throw new Error("Invalid amount or discount percentage.");
        }
        return amount * percentage / 100;
    }

    export function calculateTotal(price: number, quantity: number): number {
        return price * quantity;
    }

    let orderCounter = 1000;

    export function generateOrderId(): string {
        orderCounter++;
        return `ORD${orderCounter}`;
    }
}
