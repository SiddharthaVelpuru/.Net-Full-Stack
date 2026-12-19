class SmartPhone {
    brand;
    constructor(brand) {
        this.brand = brand;
    }
    makeCall() {
        console.log(`${this.brand} smartphone is making a call.`);
    }
    takePhoto() {
        console.log("Photo captured.");
    }
    recordVideo() {
        console.log("Video recording started.");
    }
    playMusic() {
        console.log("Music is playing.");
    }
    stopMusic() {
        console.log("Music stopped.");
    }
}
console.log("SMARTPHONE");
const phone = new SmartPhone("Samsung");
phone.makeCall();
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();
class Payment {
    amount;
    transactionId;
    constructor(amount, transactionId) {
        this.amount = amount;
        this.transactionId = transactionId;
    }
    makePayment() {
        console.log(`Payment of ${this.amount} completed. Transaction ID: ${this.transactionId}`);
    }
    printReceipt() {
        console.log(`Receipt printed for transaction ${this.transactionId}.`);
    }
    processRefund() {
        console.log(`Refund of ${this.amount} processed.`);
    }
}
console.log("\nPAYMENT");
const payment = new Payment(2500, "TXN1001");
payment.makePayment();
payment.printReceipt();
payment.processRefund();
export {};
