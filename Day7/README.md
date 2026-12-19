# TypeScript – Inheritance & Polymorphism

This project implements the inheritance and polymorphism class diagrams supplied with the practical assignment.

## Project structure

```text
TypeScript-OOP/
├── inheritance/
│   ├── single.ts
│   ├── multilevel.ts
│   ├── hierarchical.ts
│   ├── multiple.ts
│   └── hybrid.ts
├── polymorphism/
│   └── method-overriding.ts
└── README.md
```

## Requirements

- Node.js
- TypeScript compiler (`tsc`)

Install TypeScript globally if it is not already installed:

```powershell
npm install -g typescript
```

Check the installations:

```powershell
node --version
tsc --version
```

## Compile all programs

Run this command from the `TypeScript-OOP` folder:

```powershell
tsc --target ES2020 --module commonjs --outDir dist inheritance/single.ts inheritance/multilevel.ts inheritance/hierarchical.ts inheritance/multiple.ts inheritance/hybrid.ts polymorphism/method-overriding.ts
```

## Run each program

```powershell
node dist/inheritance/single.js
node dist/inheritance/multilevel.js
node dist/inheritance/hierarchical.js
node dist/inheritance/multiple.js
node dist/inheritance/hybrid.js
node dist/polymorphism/method-overriding.js
```

Each program can also be compiled and run separately:

```powershell
tsc inheritance/multilevel.ts
node inheritance/multilevel.js
```

## Concepts demonstrated

1. **Single inheritance:** one child class extends one parent class.
2. **Multilevel inheritance:** a class inherits from a derived class in a chain.
3. **Hierarchical inheritance:** multiple child classes extend the same parent class.
4. **Multiple inheritance:** TypeScript classes implement multiple interfaces because a class cannot extend multiple classes.
5. **Hybrid inheritance:** a combination of class inheritance and interface implementation.
6. **Method overriding:** child classes provide their own implementation of a parent method. A parent-class reference can refer to child-class objects, and the overridden method is selected at runtime.

## Notes about the diagrams

- The supplied reference has no separate single-inheritance diagram. `single.ts` therefore uses the `Person` → `Student` relationship from the multilevel diagram as a standalone single-inheritance example.
- The multiple-inheritance diagram contains two examples; both are implemented in `multiple.ts`.
- The hybrid-inheritance diagram contains two examples; both are implemented in `hybrid.ts`.
- The method-overriding diagram contains Online Payment and Food Delivery examples; both are implemented in `method-overriding.ts`.

All programs use TypeScript and Node.js without external libraries or frameworks.
