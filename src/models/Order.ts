export interface Order {
    orderId: string;
    productName: string;
    quantity: number;
    totalAmount: number;
    couponCode?: string;
}
