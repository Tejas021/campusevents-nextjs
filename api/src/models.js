import mongoose from 'mongoose';

export const CATEGORIES = ['tech', 'cultural', 'sports', 'workshop'];

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
});

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, enum: CATEGORIES, required: true },
    venue: { type: String, required: true },
    startsAt: { type: Date, required: true },
    capacity: { type: Number, required: true, min: 1 },
    imageUrl: String,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rsvps: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true },
);

export const User = mongoose.model('User', userSchema);
export const Event = mongoose.model('Event', eventSchema);
