import dotenv from 'dotenv';
dotenv.config();
import connectDB from './config/db.js';
import app from './app.js';

const port = process.env.PORT || 5000;

try {
  await connectDB();
  app.listen(port, () => console.log(`Server started on port ${port}`));
} catch (error) {
  console.error(`Server startup failed: ${error.message}`);
  process.exit(1);
}
