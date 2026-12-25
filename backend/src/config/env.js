import 'dotenv/config';

if (!process.env.MONGODB_URI) {
  throw new Error('MONGODB_URI is missing. Check backend/.env');
}

export const env = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI,
};