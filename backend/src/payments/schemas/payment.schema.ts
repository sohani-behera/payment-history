import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PaymentDocument = Payment & Document;

@Schema({ timestamps: true })
export class Payment {
  @Prop({ required: true }) customerId: string;
  @Prop({ required: true }) customerName: string;
  @Prop({ required: true }) amount: number;
  @Prop({ required: true }) date: string;
  @Prop({ required: true, enum: ['paid','pending','overdue'] }) status: string;
  @Prop({ required: true }) invoiceNumber: string;
  @Prop() daysOverdue?: number;
}

export const PaymentSchema = SchemaFactory.createForClass(Payment);
