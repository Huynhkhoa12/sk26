
interface PaymentMethod {
    pay(amount: number): void;
}

class CreditCardPayment implements PaymentMethod {
    pay(amount: number): void {
        console.log(`Pay ${amount} by card`);
    }
}

class MomoPayment implements PaymentMethod {
    pay(amount: number): void {
        console.log(`Pay ${amount} by Momo`);
    }
}

class Checkout {
    constructor(
        private payment: PaymentMethod
    ) {}

    process(amount: number): void {
        this.payment.pay(amount);
    }
}

// Thanh toán bằng Momo
const c = new Checkout(new MomoPayment());
c.process(500000);

// Thanh toán bằng thẻ
const c2 = new Checkout(new CreditCardPayment());
c2.process(500000);
