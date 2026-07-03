# Service Agent

A multi-tenant chatbot app: each service provider (plumber, electrician, etc.)
gets their own branded page at `/<slug>`, backed by a Claude-powered
assistant that only talks about *that* provider's rates, hours, and services.

## How it's structured

- **`lib/providers.ts`** — the "backend." One object per provider with their
  name, brand color, rate, schedule, and services. This is the file you edit
  to add a provider or update their info. No database needed for now — just
  edit this file and redeploy (Vercel redeploys in ~30-60 seconds).
- **`lib/systemPrompt.ts`** — turns a provider record into the instructions
  Claude follows. Claude is told to only use facts from this record, so it
  won't invent prices or hours.
- **`app/[slug]/page.tsx`** — the customer-facing page. Pulls the provider's
  brand color, logo, and business info and renders the "job ticket" header,
  so each provider's page looks distinct even though it's one template.
- **`app/[slug]/ChatWidget.tsx`** — the chat UI, client-side.
- **`app/api/chat/[slug]/route.ts`** — the API route that looks up the
  provider by slug and calls the Claude API with the right system prompt.

## Adding a new provider

Open `lib/providers.ts`, copy an existing entry in the `providers` object,
give it a new `slug` (this becomes the URL), and fill in their details.
That's it — their page and chatbot go live at `yourapp.com/<slug>`.

## Local setup

```bash
npm install
cp .env.example .env.local
# put your real Anthropic API key in .env.local
npm run dev
```

Visit `http://localhost:3000/plumber-joe` or `http://localhost:3000/spark-electric`
to see the two example providers.

## Deploying to Vercel

1. Push this project to a GitHub repo.
2. Import the repo in Vercel.
3. In the Vercel project's Environment Variables, add `ANTHROPIC_API_KEY`
   with your key from the Anthropic Console.
4. Deploy. Every provider page is live automatically at `/<slug>` — no
   extra routing config needed.

## What's stubbed / next steps

- **No conversation persistence** — chat history lives only in the browser
  tab. Add a database (e.g. Vercel Postgres or KV) if you want to log leads
  or resume conversations.
- **No booking system** — the assistant collects the customer's info in
  conversation and tells them the provider will follow up. Wire it to email,
  SMS (e.g. Twilio), or a calendar API to fully automate booking.
- **No provider login** — since you're managing provider info directly for
  now, there's no auth or dashboard. If you later want providers to self-edit,
  swap `lib/providers.ts` for a database table with the same shape, and add
  a simple authenticated form.
- **Logos** — set `brand.logoUrl` on a provider to show a real logo instead
  of initials.
