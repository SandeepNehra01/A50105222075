import mongoose from 'mongoose';
export const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI, { dbName: 'your_app' });
  console.log('✅ MongoDB connected');
};
