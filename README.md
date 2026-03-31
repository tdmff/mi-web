# AI Agent MVP (React + Vite + Node API)

A minimal, production-sensible starter app for an AI agent.

It includes:
- A React single-page frontend (Vite)
- A backend API route for your agent (`/api/agent`)
- OpenAI Responses API integration on the server only
- Clear setup for later Supabase integration
- Vercel-friendly project structure

## What the app does

- User enters a prompt in a textarea.
- Frontend sends it to `/api/agent`.
- Backend calls OpenAI Responses API.
- App shows loading state, response text, and errors.

## Project structure

```bash
.
├── api/
│   └── agent.js              # Server API endpoint (OpenAI call)
├── src/
│   ├── lib/
│   │   └── supabase.js       # Placeholder for future Supabase client
│   ├── App.jsx               # Main page UI and fetch logic
│   ├── main.jsx              # React entry point
│   └── styles.css            # Minimal styling
├── .env.example              # Example environment variables
├── .gitignore
├── index.html
├── package.json
├── README.md
├── vercel.json               # Vercel build/output config
└── vite.config.js
```

## Install

```bash
npm install
```

## Run locally

1) Copy env file:

```bash
cp .env.example .env
```

2) Add your API key in `.env`:

```env
OPENAI_API_KEY=your_real_openai_api_key
OPENAI_MODEL=gpt-4.1-mini
```

3) Start dev server:

```bash
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Environment variables

### Local (`.env`)
- `OPENAI_API_KEY` (required)
- `OPENAI_MODEL` (optional, default: `gpt-4.1-mini`)

### Vercel project settings
Add the same variables in **Vercel → Project → Settings → Environment Variables**:
- `OPENAI_API_KEY`
- `OPENAI_MODEL` (optional)

## Connect to GitHub

If this is a new repo:

```bash
git init
git add .
git commit -m "Initial AI agent MVP"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

If repo already exists locally, skip `git init` and only commit/push.

## Deploy to Vercel from GitHub

1. Push your code to GitHub.
2. Go to [https://vercel.com/new](https://vercel.com/new).
3. Import your GitHub repository.
4. Vercel should detect Vite settings automatically (also supported by `vercel.json`).
5. Add environment variables:
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL` (optional)
6. Click **Deploy**.

After deploy, your app serves:
- Frontend from Vite build output
- Backend API route at `/api/agent`

## How Supabase can be added later (without major refactor)

The code already reserves `src/lib/supabase.js` for client setup.

Later you can:

1. Install SDK:

```bash
npm install @supabase/supabase-js
```

2. Configure client in `src/lib/supabase.js` using env variables.

3. Add these likely environment variables:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- (server-side secret keys only in backend/serverless functions)

4. Suggested future use cases:
- **Chat history**: store each prompt/response pair in a `messages` table.
- **Users**: store user profiles and metadata.
- **Prompts/outputs**: add analytics table for prompt quality and model outputs.
- **Authentication**: enable Supabase Auth and attach user ID to saved chats.

This keeps your current MVP simple while making expansion straightforward.
