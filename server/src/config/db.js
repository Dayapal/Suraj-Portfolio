import mongoose from 'mongoose';
import { env } from './env.js';

const globalForMongoose = globalThis;

export async function connectDatabase() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!globalForMongoose.__mongooseConnectionPromise) {
    mongoose.set('strictQuery', true);
    globalForMongoose.__mongooseConnectionPromise = mongoose
      .connect(env.mongodbUri, {
        serverSelectionTimeoutMS: 8000,
      })
      .then((m) => m.connection)
      .catch((err) => {
        globalForMongoose.__mongooseConnectionPromise = null;
        throw err;
      });
  }

  return globalForMongoose.__mongooseConnectionPromise;
}
