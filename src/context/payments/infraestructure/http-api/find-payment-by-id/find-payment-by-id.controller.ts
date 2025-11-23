import { Controller, Get, NotFoundException, Param } from "@nestjs/common";
  
import { PrimitivePayment } from "src/context/payments/domain/payment";
import { FindPaymentByIdHttpDto } from "./find-payment-by-id.httml-dto";
import { FindPaymentByIdUseCase } from "src/context/payments/application/find-payment-by-id-use-case/find-payment-by-id.use-case";
import { PaymentNotFoundException } from "src/context/payments/domain/payment-not-found.exception";

@Controller('payments')
export class FindPaymentByIdController{
    constructor(private readonly findPaymentById: FindPaymentByIdUseCase){}

    @Get(':id')
    async run(@Param() params: FindPaymentByIdHttpDto): Promise<{payment: PrimitivePayment}> {
        try {
            return await this.findPaymentById.execute({
                id: params.id
            });
        } catch (error) {
            if(error instanceof PaymentNotFoundException){
                throw new NotFoundException(error.message);
            }
            throw error;
        }
    }
}