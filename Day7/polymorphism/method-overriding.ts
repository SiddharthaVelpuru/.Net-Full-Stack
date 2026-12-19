export {};

// Runtime Polymorphism using Method Overriding

// Diagram 1: Online Payment Application

class Customer {
    constructor(public customerId: number, public name: string) {}

    makePayment(payment: Payment): void {
        console.log(`${this.name} is making a payment.`);
        payment.pay();
    }
}

class Payment {
    constructor(public amount: number) {}

    pay(): void {
        console.log(`Processing payment of ${this.amount}.`);
    }
}

class UPI extends Payment {
    constructor(amount: number, public upiId: string) {
        super(amount);
    }

    override pay(): void {
        console.log(`Paid ${this.amount} using UPI ID ${this.upiId}.`);
    }
}

class CreditCard extends Payment {
    constructor(amount: number, public cardNumber: number) {
        super(amount);
    }

    override pay(): void {
        console.log(`Paid ${this.amount} using credit card ending ${String(this.cardNumber).slice(-4)}.`);
    }
}

class NetBanking extends Payment {
    constructor(amount: number, public bankName: string) {
        super(amount);
    }

    override pay(): void {
        console.log(`Paid ${this.amount} through ${this.bankName} NetBanking.`);
    }
}

console.log("ONLINE PAYMENT APPLICATION");
const customer = new Customer(1, "Rahul");
const paymentMethods: Payment[] = [
    new UPI(1200, "rahul@upi"),
    new CreditCard(2500, 1234567812345678),
    new NetBanking(3500, "State Bank")
];

paymentMethods.forEach(payment => customer.makePayment(payment));

// Diagram 2: Food Delivery Application

class FoodCustomer {
    constructor(public customerId: number, public name: string) {}

    placeOrder(restaurant: Restaurant): void {
        console.log(`${this.name} placed an order.`);
        restaurant.prepareFood();
    }
}

class Restaurant {
    constructor(public restaurantName: string) {}

    prepareFood(): void {
        console.log(`${this.restaurantName} is preparing food.`);
    }
}

class PizzaRestaurant extends Restaurant {
    constructor(restaurantName: string, public pizzaType: string) {
        super(restaurantName);
    }

    override prepareFood(): void {
        console.log(`${this.restaurantName} is preparing ${this.pizzaType} pizza.`);
    }
}

class BiryaniRestaurant extends Restaurant {
    constructor(restaurantName: string, public biryaniType: string) {
        super(restaurantName);
    }

    override prepareFood(): void {
        console.log(`${this.restaurantName} is preparing ${this.biryaniType} biryani.`);
    }
}

class BurgerRestaurant extends Restaurant {
    constructor(restaurantName: string, public burgerType: string) {
        super(restaurantName);
    }

    override prepareFood(): void {
        console.log(`${this.restaurantName} is preparing a ${this.burgerType} burger.`);
    }
}

console.log("\nFOOD DELIVERY APPLICATION");
const foodCustomer = new FoodCustomer(10, "Priya");
const restaurants: Restaurant[] = [
    new PizzaRestaurant("Pizza House", "Margherita"),
    new BiryaniRestaurant("Biryani Corner", "Chicken"),
    new BurgerRestaurant("Burger Hub", "Veg")
];

restaurants.forEach(restaurant => foodCustomer.placeOrder(restaurant));
