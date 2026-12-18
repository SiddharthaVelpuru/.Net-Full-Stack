export class Storage<T> {
    private items: T[];

    constructor(items: T[] = []) {
        this.items = items;
    }

    public addItem(item: T): void {
        this.items.push(item);
    }

    public getItem(index: number): T {
        if (!Number.isInteger(index) || index < 0 || index >= this.items.length) {
            throw new Error("Invalid storage index.");
        }
        return this.items[index];
    }

    public getAllItems(): T[] {
        return [...this.items];
    }
}
