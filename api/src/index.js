import mongoose from 'mongoose';
import { createApp } from './app.js';

const { MONGO_URL = 'mongodb://127.0.0.1:27017/campusevents', PORT = 4000 } = process.env;

await mongoose.connect(MONGO_URL);
createApp().listen(PORT, () => console.log(`API listening on :${PORT}`));
