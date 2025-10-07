import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { Payment, PaymentDocument } from './schemas/payment.schema';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class PaymentsService {
  constructor(@InjectModel(Payment.name) private paymentModel: Model<PaymentDocument>) {}

  async findByCustomer(customerId: string, query: any) {
    const { status, sortBy = 'date', order = 'desc', page = 1, limit = 10 } = query;

    const filter: any = { customerId };
    if (status) filter.status = status;

    const sortField = sortBy === 'amount' ? 'amount' : 'date';
    const sortOrder = order === 'asc' ? 1 : -1;

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.max(1, Math.min(100, Number(limit)));

    const [items, total] = await Promise.all([
      this.paymentModel
        .find(filter)
        .sort({ [sortField]: sortOrder })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .lean()
        .exec(),
      this.paymentModel.countDocuments(filter).exec(),
    ]);

    return {
      data: items.map(i => ({ id: i._id.toString(), ...i })),
      total,
      page: pageNum,
      limit: limitNum
    };
  }

  async summaryByCustomer(customerId: string) {
    const result = await this.paymentModel.aggregate([
      { $match: { customerId } },
      { $group: { _id: '$status', totalAmount: { $sum: '$amount' }, count: { $sum: 1 } } }
    ]);
    const summary = { paid: { totalAmount:0, count:0 }, pending:{totalAmount:0,count:0}, overdue:{totalAmount:0,count:0} };
    result.forEach(r => {
      summary[r._id] = { totalAmount: r.totalAmount, count: r.count };
    });
    return summary;
  }
}
