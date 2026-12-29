# workspace.ai

Your inbox and calendar, reduced to what actually needs you.

Most productivity tools ask you to put things in. This one reads what is already there. Sign in with Google and it pulls your recent Gmail and upcoming calendar events, works out which of them actually matter, and turns them into a single list of items and commitments with priorities and deadlines.

What it does
Reads the last 50 Gmail messages and 250 calendar events, 30 days ahead
Filters with keyword rules first, then sends only the uncertain messages to an LLM
Dedupes against what it already knows, using thread ID matching and LLM semantic matching
Generates commitments from the actionable items, with a priority and a deadline
Three views: a filterable item list, opportunities grouped by source, and a timeline split into overdue, upcoming, completed and undated
How ingestion works
1.
Fetch from Gmail or Calendar
2.
Rule filter: OTPs, spam, social, opportunity keywords
3.
LLM classification for the messages the rules cannot settle
4.
Two-tier dedupe: thread ID first, then semantic match against the 30 most recent items
5.
Create or update the item, and generate a commitment when it is actionable
LLM calls go through OpenRouter with a fallback chain of Gemini 2.0 Flash, Llama 3.1 8B and Mistral 7B, so one rate-limited model does not stall a sync.

Stack
Frontend: React 19, TypeScript, Vite, Tailwind, TanStack Query, React Router

Backend: Node, Express, TypeScript, Mongoose, Passport, Zod

Database: MongoDB

External: Google OAuth (gmail.readonly, calendar.readonly), OpenRouter

Running it locally
Requires Node 20+ and a MongoDB instance.

server/.env:

MONGODB_URI=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
BACKEND_URL=http://localhost:5000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=
SESSION_SECRET=
OPENROUTER_API_KEY=
cd server && npm install && npm run dev
cd client && npm install && npm run dev
The Google OAuth client needs an authorised redirect URI of BACKEND_URL/api/auth/google/callback, with the Gmail and Calendar read scopes enabled on the consent screen.

Security
Every database query is scoped to the signed-in user
helmet, rate limiting on the auth and sync routes, and a per-user sync lock with a TTL index so two syncs cannot run at once
User content is wrapped and sanitised before it reaches an LLM prompt
External calls use p-retry with timeouts