import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecommerce_premium';
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, { dbName: 'ecommerce_premium' });
  console.log('Connected to MongoDB');
}
