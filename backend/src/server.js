import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import { app } from './app.js';

try {
  await connectDB();
  app.listen(env.port, () => console.log(`Server: http://localhost:${env.port}`));
} catch (err) {
  console.error('Startup failed:', err.message);
  process.exit(1);
}