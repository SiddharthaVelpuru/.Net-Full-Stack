export {};

// Multiple Inheritance is demonstrated with interfaces.
// TypeScript classes cannot extend more than one class.

// Diagram 1: SmartPhone implements Camera and MusicPlayer interfaces.

interface Camera {
    takePhoto(): void;
    recordVideo(): void;
}

interface MusicPlayer {
    playMusic(): void;
    stopMusic(): void;
}

class SmartPhone implements Camera, MusicPlayer {
    constructor(public brand: string) {}

    makeCall(): void {
        console.log(`${this.brand} smartphone is making a call.`);
    }

    takePhoto(): void {
        console.log("Photo captured.");
    }

    recordVideo(): void {
        console.log("Video recording started.");
    }

    playMusic(): void {
        console.log("Music is playing.");
    }

    stopMusic(): void {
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

// Diagram 2: Payment implements Printable and Refundable interfaces.

interface Printable {
    printReceipt(): void;
}

interface Refundable {
    processRefund(): void;
}

class Payment implements Printable, Refundable {
    constructor(public amount: number, public transactionId: string) {}

    makePayment(): void {
        console.log(`Payment of ${this.amount} completed. Transaction ID: ${this.transactionId}`);
    }

    printReceipt(): void {
        console.log(`Receipt printed for transaction ${this.transactionId}.`);
    }

    processRefund(): void {
        console.log(`Refund of ${this.amount} processed.`);
    }
}

console.log("\nPAYMENT");
const payment = new Payment(2500, "TXN1001");
payment.makePayment();
payment.printReceipt();
payment.processRefund();
