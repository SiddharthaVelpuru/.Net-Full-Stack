export {};

// Hierarchical Inheritance: BankAccount -> SavingsAccount and CurrentAccount

class BankAccount {
    constructor(public accountNumber: number, public balance: number) {}

    deposit(amount: number): void {
        if (amount <= 0) {
            console.log("Deposit amount must be greater than zero.");
            return;
        }
        this.balance += amount;
        console.log(`Deposited: ${amount}. Updated balance: ${this.balance}`);
    }

    withdraw(amount: number): void {
        if (amount <= 0 || amount > this.balance) {
            console.log("Invalid withdrawal amount or insufficient balance.");
            return;
        }
        this.balance -= amount;
        console.log(`Withdrawn: ${amount}. Updated balance: ${this.balance}`);
    }
}

class SavingsAccount extends BankAccount {
    constructor(
        accountNumber: number,
        balance: number,
        public interestRate: number
    ) {
        super(accountNumber, balance);
    }

    calculateInterest(): number {
        const interest = this.balance * this.interestRate / 100;
        console.log(`Savings interest: ${interest}`);
        return interest;
    }
}

class CurrentAccount extends BankAccount {
    constructor(
        accountNumber: number,
        balance: number,
        public overdraftLimit: number
    ) {
        super(accountNumber, balance);
    }

    checkOverdraft(): void {
        console.log(`Available overdraft: ${this.overdraftLimit}`);
    }
}

const savings = new SavingsAccount(10001, 20000, 5);
console.log("Savings Account");
savings.deposit(2000);
savings.calculateInterest();
savings.withdraw(1000);

const current = new CurrentAccount(20001, 15000, 5000);
console.log("\nCurrent Account");
current.withdraw(3000);
current.checkOverdraft();
