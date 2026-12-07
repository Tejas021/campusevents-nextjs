# Securing the API: what changed and why

- **Secrets:** API refuses to start in production with a missing or short (<32) `JWT_SECRET`; the revalidate route rejects every call in production without a strong `REVALIDATE_SECRET`. Public dev defaults cannot reach production.
- **Constant-time compare:** the revalidate secret uses `timingSafeEqual`, so response time leaks nothing about it.
- **Rate limit:** `express-rate-limit` allows 20 login/register tries per 15 minutes per IP, which slows password guessing.
- **Headers:** `helmet` adds the standard security headers in one line.
- **CORS:** limited to `CORS_ORIGIN` (dev default http://localhost:3000). The web app calls the API from its server, and CORS is only enforced by browsers, so it is not needed today.
- **JWT:** `jwt.verify` is pinned to `HS256`, so no other algorithm is accepted.
- **No data leak:** events return `rsvpCount` and (with a valid token) `going`, never the list of user IDs.
- **Errors:** 400s send a generic message plus field names, not mongoose internals; register checks email format and string types.
- **Body size:** `express.json({ limit: '10kb' })` stops oversized payloads.
- **RSVP race:** capacity is checked inside one `updateOne` (`$expr` + `$size`), so two people cannot take the last seat.
- **Tests:** `npm test` in `api/` covers 401, 403, rate limit, production secret check, no leaked IDs, bad register body, body limit and the RSVP race.
