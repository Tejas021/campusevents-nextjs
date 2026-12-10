// Vercel entry: it picks index.js before src/app.js. Local dev and npm start use src/index.js.
import 'express'; // Vercel only treats a file that imports express as the entry
import mongoose from 'mongoose';
import { createApp } from './src/app.js';

await mongoose.connect(process.env.MONGO_URL);
export default createApp();
