// Runtime Polymorphism using Method Overriding
// Diagram 1: Online Payment Application
class Customer {
    customerId;
    name;
    constructor(customerId, name) {
        this.customerId = customerId;
        this.name = name;
    }
    makePayment(payment) {
        console.log(`${this.name} is making a payment.`);
        payment.pay();
    }
}
class Payment {
    amount;
    constructor(amount) {
        this.amount = amount;
    }
    pay() {
        console.log(`Processing payment of ${this.amount}.`);
    }
}
class UPI extends Payment {
    upiId;
    constructor(amount, upiId) {
        super(amount);
        this.upiId = upiId;
    }
    pay() {
        console.log(`Paid ${this.amount} using UPI ID ${this.upiId}.`);
    }
}
class CreditCard extends Payment {
    cardNumber;
    constructor(amount, cardNumber) {
        super(amount);
        this.cardNumber = cardNumber;
    }
    pay() {
        console.log(`Paid ${this.amount} using credit card ending ${String(this.cardNumber).slice(-4)}.`);
    }
}
class NetBanking extends Payment {
    bankName;
    constructor(amount, bankName) {
        super(amount);
        this.bankName = bankName;
    }
    pay() {
        console.log(`Paid ${this.amount} through ${this.bankName} NetBanking.`);
    }
}
console.log("ONLINE PAYMENT APPLICATION");
const customer = new Customer(1, "Rahul");
const paymentMethods = [
    new UPI(1200, "rahul@upi"),
    new CreditCard(2500, 1234567812345678),
    new NetBanking(3500, "State Bank")
];
paymentMethods.forEach(payment => customer.makePayment(payment));
// Diagram 2: Food Delivery Application
class FoodCustomer {
    customerId;
    name;
    constructor(customerId, name) {
        this.customerId = customerId;
        this.name = name;
    }
    placeOrder(restaurant) {
        console.log(`${this.name} placed an order.`);
        restaurant.prepareFood();
    }
}
class Restaurant {
    restaurantName;
    constructor(restaurantName) {
        this.restaurantName = restaurantName;
    }
    prepareFood() {
        console.log(`${this.restaurantName} is preparing food.`);
    }
}
class PizzaRestaurant extends Restaurant {
    pizzaType;
    constructor(restaurantName, pizzaType) {
        super(restaurantName);
        this.pizzaType = pizzaType;
    }
    prepareFood() {
        console.log(`${this.restaurantName} is preparing ${this.pizzaType} pizza.`);
    }
}
class BiryaniRestaurant extends Restaurant {
    biryaniType;
    constructor(restaurantName, biryaniType) {
        super(restaurantName);
        this.biryaniType = biryaniType;
    }
    prepareFood() {
        console.log(`${this.restaurantName} is preparing ${this.biryaniType} biryani.`);
    }
}
class BurgerRestaurant extends Restaurant {
    burgerType;
    constructor(restaurantName, burgerType) {
        super(restaurantName);
        this.burgerType = burgerType;
    }
    prepareFood() {
        console.log(`${this.restaurantName} is preparing a ${this.burgerType} burger.`);
    }
}
console.log("\nFOOD DELIVERY APPLICATION");
const foodCustomer = new FoodCustomer(10, "Priya");
const restaurants = [
    new PizzaRestaurant("Pizza House", "Margherita"),
    new BiryaniRestaurant("Biryani Corner", "Chicken"),
    new BurgerRestaurant("Burger Hub", "Veg")
];
restaurants.forEach(restaurant => foodCustomer.placeOrder(restaurant));
export {};
