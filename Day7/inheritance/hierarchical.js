// Hierarchical Inheritance: BankAccount -> SavingsAccount and CurrentAccount
class BankAccount {
    accountNumber;
    balance;
    constructor(accountNumber, balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }
    deposit(amount) {
        if (amount <= 0) {
            console.log("Deposit amount must be greater than zero.");
            return;
        }
        this.balance += amount;
        console.log(`Deposited: ${amount}. Updated balance: ${this.balance}`);
    }
    withdraw(amount) {
        if (amount <= 0 || amount > this.balance) {
            console.log("Invalid withdrawal amount or insufficient balance.");
            return;
        }
        this.balance -= amount;
        console.log(`Withdrawn: ${amount}. Updated balance: ${this.balance}`);
    }
}
class SavingsAccount extends BankAccount {
    interestRate;
    constructor(accountNumber, balance, interestRate) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }
    calculateInterest() {
        const interest = this.balance * this.interestRate / 100;
        console.log(`Savings interest: ${interest}`);
        return interest;
    }
}
class CurrentAccount extends BankAccount {
    overdraftLimit;
    constructor(accountNumber, balance, overdraftLimit) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }
    checkOverdraft() {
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
export {};
