"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Storage = void 0;
class Storage {
    constructor(items = []) {
        this.items = items;
    }
    addItem(item) {
        this.items.push(item);
    }
    getItem(index) {
        if (!Number.isInteger(index) || index < 0 || index >= this.items.length) {
            throw new Error("Invalid storage index.");
        }
        return this.items[index];
    }
    getAllItems() {
        return [...this.items];
    }
}
exports.Storage = Storage;
