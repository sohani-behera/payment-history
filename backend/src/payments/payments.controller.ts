import { Controller, Get, Param, Query } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller('customers/:customerId/payments')
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @Get()
  async getPayments(@Param('customerId') customerId: string, @Query() query: any) {
    const result = await this.paymentsService.findByCustomer(customerId, query);
    return result;
  }

  @Get('summary')
  async summary(@Param('customerId') customerId: string) {
    return this.paymentsService.summaryByCustomer(customerId);
  }
}
