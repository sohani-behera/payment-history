const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

async function run() {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://root:example@localhost:27017/payments?authSource=admin';
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to Mongo for seeding');

  const schema = new mongoose.Schema({
    customerId: String,
    customerName: String,
    amount: Number,
    date: String,
    status: String,
    invoiceNumber: String,
    daysOverdue: Number
  });

  const Payment = mongoose.model('Payment', schema, 'payments');

  const customerId = 'cust-123';
  const now = Date.now();
  const sample = [];
  for (let i = 1; i <= 45; i++) {
    const status = i % 7 === 0 ? 'overdue' : (i % 3 === 0 ? 'pending' : 'paid');
    const date = new Date(now - i * 24 * 60 * 60 * 1000).toISOString();
    sample.push({
      customerId,
      customerName: 'John Doe',
      amount: Math.round((Math.random() * 10000)) / 100,
      date,
      status,
      invoiceNumber: `INV-${1000 + i}`,
      daysOverdue: status === 'overdue' ? Math.floor(Math.random() * 30) + 1 : undefined
    });
  }

  await Payment.deleteMany({ customerId });
  await Payment.insertMany(sample);
  console.log('Seed complete');
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
