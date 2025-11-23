export class PaymentNotFoundException extends Error {
    constructor(public readonly paymentId: string) {
        super(`Payment with ID ${paymentId} not found.`);
    }
}