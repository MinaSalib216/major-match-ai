# MajorMatchAI

An adaptive major-and-career quiz for high schoolers who have no idea what they want to study.

Most of these tests online ask you 20 fixed questions and hand back one of a dozen canned results ("You're an ENGINEER type!") no matter who you are. **MajorMatchAI doesn't work that way.** Every question is generated live by an LLM based on everything you've answered so far — it starts broad (what kind of work pulls at you at all), then narrows in on the specific territory you keep reaching for, mixing in real jobs and fields of study you've probably never even heard of so you have something concrete to react to. You can't pick a major you don't know exists.

By the end of the 18 questions, it gives you:
- **Three fields** you genuinely belong in, based on your actual answers (not a generic label)
- Every **undergraduate major** inside each field, including ones you likely haven't considered
- The **real jobs** those majors lead to, with honest pay numbers and how competitive they are
- **Doors that open with one more test or credential** (e.g. an MCAT, a bar exam, a specific grad program)
- A **first-year course plan** that keeps all three fields open, so you don't have to commit yet
- A follow-up box to argue with the results or ask about anything it didn't cover
- A one-click **PDF export** of the whole thing, in English or Arabic

## Why this exists as source code, not a hosted site

This calls an LLM live, 20 to 100+ times per completed session (one call per question, plus more for the results and PDF export). That means **someone has to pay for that usage**, so this repo is meant to be **cloned and self-hosted** with your own Anthropic API key rather than used from a site the original author runs. Your key stays yours, your usage is your own to control, and nobody's API bill balloons because a link got shared around a school.

## How it's built

- **Frontend**: a single React component (`src/App.jsx`), built with [Vite](https://vitejs.dev/).
- **Backend**: one serverless function (`api/ask.js`) that holds your Anthropic API key and proxies requests to it. The browser never talks to Anthropic directly and never sees your key — it only ever calls `/api/ask` on your own deployment.

## Deploy your own copy

### Option A: one-click on Vercel (easiest)

1. Fork this repo.
2. Go to [vercel.com/new](https://vercel.com/new), import your fork.
3. When prompted for environment variables, add `ANTHROPIC_API_KEY` with your own key from [console.anthropic.com](https://console.anthropic.com/).
4. Deploy. Vercel builds the frontend and turns `api/ask.js` into a serverless function automatically.

### Option B: run it locally

```bash
git clone <your-fork-url>
cd major-match-ai
npm install
cp .env.example .env   # fill in ANTHROPIC_API_KEY
npx vercel dev          # serves both the frontend and /api/ask on http://localhost:3000
```

(`npm run dev` alone only serves the frontend — the questions won't load without `/api/ask` also running, which is what `vercel dev` provides. If you'd rather not install the Vercel CLI, you can point `vite.config.js`'s proxy at any other Node server that implements the same `/api/ask` contract.)

## Keeping costs sane

- The backend defaults to `claude-haiku-4-5-20251001`, a cheap and fast model. You can override it by setting `ANTHROPIC_MODEL` in your environment — see `.env.example`.
- Since this is public-facing once deployed, consider adding your own rate limiting (e.g. Vercel's [Edge Config](https://vercel.com/docs/edge-config) or a simple IP-based limiter in `api/ask.js`) before sharing it widely, so one person hammering refresh can't run up your bill.
- Set a budget alert in your Anthropic console so you find out before it's a problem, not after.

## Notes

- No API keys or personal data are stored in this repository. `ANTHROPIC_API_KEY` is read from an environment variable at runtime only.
- The content is deliberately written for a Southern California student (name-drops real employers and industries there) as a way of making the "real jobs near you" parts concrete — swap `SOCAL` in `src/App.jsx` for your own region's context if you're adapting this elsewhere.
