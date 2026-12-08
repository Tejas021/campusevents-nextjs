import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { Event, User, CATEGORIES } from "./models.js";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
// Fail fast: never run in production with the public dev secret or a short one.
if (process.env.NODE_ENV === "production" && JWT_SECRET.length < 32)
  throw new Error(
    "JWT_SECRET must be set (32+ characters) when NODE_ENV=production"
  );
const PAGE_SIZE = 9;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Pick only the fields a client may set (never createdBy / rsvps).
const pickEvent = (b) =>
  Object.fromEntries(
    [
      "title",
      "description",
      "category",
      "venue",
      "startsAt",
      "capacity",
      "imageUrl",
    ]
      .filter((k) => b[k] !== undefined && b[k] !== "")
      .map((k) => [k, b[k]])
  );

// Never send who RSVPed: only the count, and `going` for the caller when they sent a valid token.
const publicEvent = (event, userId) => {
  const { rsvps, ...rest } = event.toJSON();
  const going = userId && rsvps.some((id) => id.toString() === userId);
  return { ...rest, rsvpCount: rsvps.length, ...(userId && { going }) };
};

// Mongoose messages can leak schema details: send field names only.
const badRequest = (res, e) =>
  res
    .status(400)
    .json({ error: "Invalid event", fields: Object.keys(e.errors ?? {}) });

const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email });
const sign = (u) =>
  jwt.sign({ sub: u.id, name: u.name }, JWT_SECRET, { expiresIn: "7d" });

// The user id from a valid Bearer token, or undefined.
function userIdFrom(req) {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  try {
    return jwt.verify(token, JWT_SECRET, { algorithms: ["HS256"] }).sub;
  } catch {}
}

function auth(req, res, next) {
  req.userId = userIdFrom(req);
  if (!req.userId) return res.status(401).json({ error: "Not authenticated" });
  next();
}

// Load :id, 404 on bad id or missing event.
async function loadEvent(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id))
    return res.status(404).json({ error: "Event not found" });
  req.event = await Event.findById(req.params.id).populate("createdBy", "name");
  if (!req.event) return res.status(404).json({ error: "Event not found" });
  next();
}

const isOwner = (req) => req.event.createdBy.id === req.userId;

export function createApp() {
  const app = express();
  // Request log: "GET /events?q=react 200 12ms user=<id>". Logs once the response is sent.
  app.use((req, res, next) => {
    const start = Date.now();
    res.on("finish", () =>
      console.log(
        `[api] ${req.method} ${req.originalUrl} ${res.statusCode} ${
          Date.now() - start
        }ms${req.userId ? ` user=${req.userId}` : ""}`
      )
    );
    next();
  });
  app.use(helmet());
  // The web app calls this API from its server, so CORS is not needed for it; this only allows one browser origin.
  app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:3000" }));
  app.use(express.json({ limit: "10kb" }));

  // 20 attempts per 15 minutes per IP, shared by login and register (slows password guessing).
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
  });

  app.get("/health", (_req, res) => res.json({ ok: true }));

  app.post("/auth/register", authLimiter, async (req, res) => {
    const { name, email, password } = req.body ?? {};
    const fields = [];
    if (typeof name !== "string" || !name.trim()) fields.push("name");
    if (typeof email !== "string" || !EMAIL.test(email)) fields.push("email");
    if (typeof password !== "string" || password.length < 8)
      fields.push("password");
    if (fields.length)
      return res.status(400).json({ error: "Invalid registration", fields });
    if (await User.exists({ email: email.toLowerCase() }))
      return res.status(409).json({ error: "Email already registered" });
    const user = await User.create({
      name,
      email,
      passwordHash: await bcrypt.hash(password, 10),
    });
    res.status(201).json({ token: sign(user), user: publicUser(user) });
  });

  app.post("/auth/login", authLimiter, async (req, res) => {
    const { email, password } = req.body ?? {};
    const user =
      typeof email === "string" &&
      typeof password === "string" &&
      (await User.findOne({ email: email.toLowerCase() }));
    console.log(user, password);
    if (!user || !(await bcrypt.compare(password, user.passwordHash)))
      return res.status(401).json({ error: "Invalid email or password" });
    res.json({ token: sign(user), user: publicUser(user) });
  });

  app.get("/events", async (req, res) => {
    const { q, category } = req.query;
    const page = Math.max(1, Number(req.query.page) || 1);
    console.log(q, category, page);
    const filter = {};
    if (category) filter.category = String(category);
    if (q)
      filter.title = {
        $regex: String(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        $options: "i",
      };
    const [events, total] = await Promise.all([
      Event.find(filter)
        .sort({ startsAt: 1 })
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE)
        .populate("createdBy", "name"),
      Event.countDocuments(filter),
    ]);
    res.json({
      events: events.map((e) => publicEvent(e, userIdFrom(req))),
      page,
      pages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
      total,
    });
  });

  app.get("/events/:id", loadEvent, (req, res) =>
    res.json(publicEvent(req.event, userIdFrom(req)))
  );

  app.post("/events", auth, async (req, res) => {
    try {
      const event = await Event.create({
        ...pickEvent(req.body),
        createdBy: req.userId,
      });
      res.status(201).json(publicEvent(event, req.userId));
    } catch (e) {
      badRequest(res, e);
    }
  });

  app.patch("/events/:id", auth, loadEvent, async (req, res) => {
    if (!isOwner(req))
      return res
        .status(403)
        .json({ error: "Only the owner can edit this event" });
    try {
      Object.assign(req.event, pickEvent(req.body));
      await req.event.save();
      res.json(publicEvent(req.event, req.userId));
    } catch (e) {
      badRequest(res, e);
    }
  });

  app.delete("/events/:id", auth, loadEvent, async (req, res) => {
    if (!isOwner(req))
      return res
        .status(403)
        .json({ error: "Only the owner can delete this event" });
    await req.event.deleteOne();
    res.status(204).end();
  });

  // Toggle: add the user to rsvps, or remove them if already in.
  app.post("/events/:id/rsvp", auth, loadEvent, async (req, res) => {
    const going = req.event.rsvps.some((id) => id.toString() === req.userId);
    // Capacity is checked inside the update, so two simultaneous RSVPs cannot both take the last seat.
    const { matchedCount } = await Event.updateOne(
      going
        ? { _id: req.event._id }
        : {
            _id: req.event._id,
            $expr: { $lt: [{ $size: "$rsvps" }, "$capacity"] },
          },
      going
        ? { $pull: { rsvps: req.userId } }
        : { $addToSet: { rsvps: req.userId } }
    );
    if (!matchedCount) return res.status(409).json({ error: "Event is full" });
    res.json({ going: !going });
  });

  // Aggregation: events + total RSVPs per category.
  app.get("/stats/categories", async (_req, res) => {
    const rows = await Event.aggregate([
      {
        $group: {
          _id: "$category",
          events: { $sum: 1 },
          rsvps: { $sum: { $size: "$rsvps" } },
        },
      },
      { $project: { _id: 0, category: "$_id", events: 1, rsvps: 1 } },
      { $sort: { category: 1 } },
    ]);
    res.json(
      CATEGORIES.map(
        (c) =>
          rows.find((r) => r.category === c) ?? {
            category: c,
            events: 0,
            rsvps: 0,
          }
      )
    );
  });

  app.use((err, _req, res, _next) => {
    // Bad JSON or a body over 10kb carries a 4xx status; everything else is ours.
    if (err.status >= 400 && err.status < 500)
      return res.status(err.status).json({ error: "Bad request" });
    console.error(err);
    res.status(500).json({ error: "Server error" });
  });

  return app;
}
