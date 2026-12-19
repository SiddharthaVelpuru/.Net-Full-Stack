export class Product {
    private productId: number;
    private productName: string;
    private price: number;

    constructor(
    productId: number,
    productName: string,
    price: number
) {
    this.productId = productId;
    this.productName = productName;
    this.price = 0;
    this.setPrice(price);
}

    public getProductId(): number {
        return this.productId;
    }

    public getProductName(): string {
        return this.productName;
    }

    public getPrice(): number {
        return this.price;
    }

    public setProductName(name: string): void {
        if (name.trim() === "") {
            throw new Error("Product name cannot be empty.");
        }
        this.productName = name;
    }

    public setPrice(price: number): void {
        if (!Number.isFinite(price) || price < 0) {
            throw new Error("Price cannot be negative or invalid.");
        }
        this.price = price;
    }

    public displayProduct(): void {
        console.log(`Product ID: ${this.productId}`);
        console.log(`Product Name: ${this.productName}`);
        console.log(`Price: ₹${this.price}`);
    }
}
