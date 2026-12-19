import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

export class Admin extends User implements ProductOperations {
    constructor(
        userId: number,
        name: string,
        email: string,
        private products: Product[]
    ) {
        super(userId, name, email);
    }

    public displayRole(): void {
        console.log(`${this.name} is an Admin.`);
        console.log(`Account Status: ${this.accountStatus}`);
    }

    public addProduct(product: Product): void {
        const exists = this.products.some(
            item => item.getProductId() === product.getProductId()
        );

        if (exists) {
            console.log("Product already exists.");
            return;
        }

        this.products.push(product);
        console.log("Product added successfully.");
    }

    public updateProduct(productId: number, productName: string, price: number): void {
        const product = this.products.find(
            item => item.getProductId() === productId
        );

        if (!product) {
            console.log("Product not found.");
            return;
        }

        product.setProductName(productName);
        product.setPrice(price);
        console.log("Product updated successfully.");
    }

    public deleteProduct(productId: number): void {
        const index = this.products.findIndex(
            item => item.getProductId() === productId
        );

        if (index === -1) {
            console.log("Product not found.");
            return;
        }

        this.products.splice(index, 1);
        console.log("Product deleted successfully.");
    }
}
