import { Body, Controller, Post } from "@nestjs/common";
import { CreatePaymentUseCase } from "src/context/payments/application/create-payment/create-payment-use-case";
import { CreatePaymentHttpDto } from "./create-payment.http-dto";
import { PrimitivePayment } from "src/context/payments/domain/payment";

@Controller('payments')
export class CreatePaymentController{
    constructor(private readonly createPaymentUseCase: CreatePaymentUseCase){}

    @Post()
    async run(@Body() createPaymentHttpDto: CreatePaymentHttpDto): Promise<{payment: PrimitivePayment}> {
        return await this.createPaymentUseCase.execute({
            amount: createPaymentHttpDto.amount,
            customerId: createPaymentHttpDto.customerId,
        });
    }
}