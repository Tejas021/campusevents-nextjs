import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { Event, User, CATEGORIES } from './models.js';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const PAGE_SIZE = 9;

// Pick only the fields a client may set (never createdBy / rsvps).
const pickEvent = (b) =>
  Object.fromEntries(
    ['title', 'description', 'category', 'venue', 'startsAt', 'capacity', 'imageUrl']
      .filter((k) => b[k] !== undefined && b[k] !== '')
      .map((k) => [k, b[k]]),
  );

const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email });
const sign = (u) => jwt.sign({ sub: u.id, name: u.name }, JWT_SECRET, { expiresIn: '7d' });

function auth(req, res, next) {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  try {
    req.userId = jwt.verify(token, JWT_SECRET).sub;
    next();
  } catch {
    res.status(401).json({ error: 'Not authenticated' });
  }
}

// Load :id, 404 on bad id or missing event.
async function loadEvent(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ error: 'Event not found' });
  req.event = await Event.findById(req.params.id).populate('createdBy', 'name');
  if (!req.event) return res.status(404).json({ error: 'Event not found' });
  next();
}

const isOwner = (req) => req.event.createdBy.id === req.userId;

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/health', (_req, res) => res.json({ ok: true }));

  app.post('/auth/register', async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 8)
      return res.status(400).json({ error: 'Name, email and a password of 8+ characters are required' });
    if (await User.exists({ email: email.toLowerCase() }))
      return res.status(409).json({ error: 'Email already registered' });
    const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10) });
    res.status(201).json({ token: sign(user), user: publicUser(user) });
  });

  app.post('/auth/login', async (req, res) => {
    const { email = '', password = '' } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.passwordHash)))
      return res.status(401).json({ error: 'Invalid email or password' });
    res.json({ token: sign(user), user: publicUser(user) });
  });

  app.get('/events', async (req, res) => {
    const { q, category } = req.query;
    const page = Math.max(1, Number(req.query.page) || 1);
    const filter = {};
    if (category) filter.category = String(category);
    if (q) filter.title = { $regex: String(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    const [events, total] = await Promise.all([
      Event.find(filter)
        .sort({ startsAt: 1 })
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE)
        .populate('createdBy', 'name'),
      Event.countDocuments(filter),
    ]);
    res.json({ events, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)), total });
  });

  app.get('/events/:id', loadEvent, (req, res) => res.json(req.event));

  app.post('/events', auth, async (req, res) => {
    try {
      const event = await Event.create({ ...pickEvent(req.body), createdBy: req.userId });
      res.status(201).json(event);
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  app.patch('/events/:id', auth, loadEvent, async (req, res) => {
    if (!isOwner(req)) return res.status(403).json({ error: 'Only the owner can edit this event' });
    try {
      Object.assign(req.event, pickEvent(req.body));
      await req.event.save();
      res.json(req.event);
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  app.delete('/events/:id', auth, loadEvent, async (req, res) => {
    if (!isOwner(req)) return res.status(403).json({ error: 'Only the owner can delete this event' });
    await req.event.deleteOne();
    res.status(204).end();
  });

  // Toggle: add the user to rsvps, or remove them if already in.
  app.post('/events/:id/rsvp', auth, loadEvent, async (req, res) => {
    const going = req.event.rsvps.some((id) => id.toString() === req.userId);
    if (!going && req.event.rsvps.length >= req.event.capacity)
      return res.status(409).json({ error: 'Event is full' });
    await Event.updateOne(
      { _id: req.event._id },
      going ? { $pull: { rsvps: req.userId } } : { $addToSet: { rsvps: req.userId } },
    );
    res.json({ going: !going });
  });

  // Aggregation: events + total RSVPs per category.
  app.get('/stats/categories', async (_req, res) => {
    const rows = await Event.aggregate([
      { $group: { _id: '$category', events: { $sum: 1 }, rsvps: { $sum: { $size: '$rsvps' } } } },
      { $project: { _id: 0, category: '$_id', events: 1, rsvps: 1 } },
      { $sort: { category: 1 } },
    ]);
    res.json(CATEGORIES.map((c) => rows.find((r) => r.category === c) ?? { category: c, events: 0, rsvps: 0 }));
  });

  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  });

  return app;
}
