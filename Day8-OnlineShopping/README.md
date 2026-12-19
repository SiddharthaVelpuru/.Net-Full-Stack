# Online Shopping Management System

A TypeScript-only source project demonstrating OOP concepts, interfaces, namespaces, modules and generics.

## Requirements
- Node.js
- npm

## Run in VS Code terminal

```powershell
npm install
npm run build
npm start
```

The TypeScript source files are inside `src/`. The compiler generates runnable JavaScript in `dist/`; this generated output is required by Node.js and is not hand-written application source.

## Features
- Abstract `User` class with `Customer` and `Admin` subclasses
- `ProductOperations` interface implemented by `Admin`
- Encapsulated `Product` class with price validation
- Three `placeOrder()` overload signatures
- Public, private and protected access modifiers
- Generic `Storage<T>` for products, customers and orders
- `ShoppingUtils` namespace for discount, total and order ID utilities
- Separate modules connected with imports and exports
