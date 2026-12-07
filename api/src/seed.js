import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { Event, User } from './models.js';

const { MONGO_URL = 'mongodb://127.0.0.1:27017/campusevents' } = process.env;
await mongoose.connect(MONGO_URL);
await Promise.all([User.deleteMany({}), Event.deleteMany({})]);

const passwordHash = await bcrypt.hash('password123', 10);
const [alice, bob] = await User.create([
  { name: 'Alice', email: 'alice@college.edu', passwordHash },
  { name: 'Bob', email: 'bob@college.edu', passwordHash },
]);

const DAY = 86400000;
const rows = [
  ['Intro to React Workshop', 'workshop', 'Lab 2'], ['Hackathon 24h', 'tech', 'Main Hall'],
  ['Open Mic Night', 'cultural', 'Auditorium'], ['Inter-college Football', 'sports', 'Stadium'],
  ['Docker for Beginners', 'workshop', 'Lab 1'], ['AI Club Talk', 'tech', 'Room 101'],
  ['Diwali Cultural Fest', 'cultural', 'Courtyard'], ['Basketball Finals', 'sports', 'Gym'],
  ['MongoDB Meetup', 'tech', 'Room 204'], ['Photography Walk', 'cultural', 'Campus Garden'],
  ['Git & GitHub Workshop', 'workshop', 'Lab 3'], ['Chess Tournament', 'sports', 'Library Hall'],
  ['Robotics Demo Day', 'tech', 'Workshop Bay'], ['Poetry Evening', 'cultural', 'Cafe'],
  ['Resume Clinic', 'workshop', 'Room 12'], ['Cricket Practice Match', 'sports', 'Ground B'],
  ['Cybersecurity CTF', 'tech', 'Lab 4'], ['Dance Showcase', 'cultural', 'Auditorium'],
  ['Public Speaking Workshop', 'workshop', 'Room 8'], ['Table Tennis Open', 'sports', 'Gym'],
];

await Event.create(
  rows.map(([title, category, venue], i) => ({
    title,
    category,
    venue,
    description: `${title}: join fellow students for a fun, hands-on session. Everyone is welcome.`,
    startsAt: new Date(Date.now() + (i + 1) * 2 * DAY),
    capacity: 20 + i * 5,
    imageUrl: `https://picsum.photos/seed/campus${i}/800/400`,
    createdBy: i % 2 ? bob : alice,
    rsvps: i % 3 === 0 ? [alice.id, bob.id] : i % 3 === 1 ? [bob.id] : [],
  })),
);

console.log(`Seeded ${rows.length} events and 2 users`);
await mongoose.disconnect();
