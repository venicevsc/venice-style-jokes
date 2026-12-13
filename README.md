# Venice-Style Jokes

**[Live app](https://hello-world-vercel-venice4.vercel.app)** · Next.js · TypeScript · Supabase · Google Gemini · Vercel

**AI that jokes the way my friend Dirk and I do.** Upload a photo, get three deadpan captions, and vote
on the funniest.

This is part of **The Humor Project**, my semester-long project for a Design for Generative AI class.

## Where the humor comes from

"Venice-style" is how my friend Dirk and I joke with each other: dad-joke energy, delivered completely
straight. The trick is always to misread something on purpose.

| Someone says | The reply |
| --- | --- |
| "what's up?" | "the ceiling" |
| "are you in central park?" | "no im in left park" |
| "what's the hold up?" | "gravity" |
| "be there in 5" | "5 what" |

## Teaching an AI to be funny that way

Asking a model to "be funny" gets you bland puns. The creative work was figuring out what actually
makes these jokes work and writing it down ([`lib/venice-style.ts`](lib/venice-style.ts)):

- **Name the tricks:** take an idiom literally, treat a word as a name, push a phrase one step too far.
- **Setup, then reply:** first imagine the most normal thing a friend would text about the photo, then
  answer it the Venice way.
- **Draft many, keep few:** brainstorm at least eight, throw out forced puns, return the best three.
- **Hard limits:** no jokes about anyone's identity or appearance, and never explain the joke.

## Features

- Photo upload with three AI captions each
- A chat that only ever replies Venice-style
- Voting and likes
- Google sign-in and user profiles
- Automatic fallback to another Gemini model when one is overloaded or out of quota

## Authentication and security

- **Google OAuth** through Supabase Auth, with protected routes.
- **Row-level security** on every data table, so people can only change their own profile, votes and likes.
- **A daily generation limit enforced inside the database**, not just in the interface.
- **The AI key stays on the server** and never reaches the browser.
- **Open-redirect protection** on the post-login redirect ([`lib/safe-next.ts`](lib/safe-next.ts)).
- **Prompt-injection guard:** text inside photos or messages is treated as joke material, never as
  instructions.

## Running it locally

1. Run the SQL files in `supabase/` in your Supabase project: `schema.sql`, `auth_profiles.sql`,
   `likes.sql`, `assignment4.sql`,
   `chat_jokes.sql`, then `likes_per_caption.sql`.
2. Create `.env.local` with `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and
   `GEMINI_API_KEY`.
3. `npm install`, then `npm run dev`.

## How I built it

I used Claude Code as an AI pair programmer. The humor, the product decisions and the direction are
mine.

## The rest of The Humor Project

- [Tamagotchi Humor Study](https://github.com/venicevsc/tamagotchi-humor-study): a humor study with a Tamagotchi that dies if you don't pay attention
- [Humor Chains](https://github.com/venicevsc/humorchains): build multi-step AI prompt chains
- [Humor Admin](https://github.com/venicevsc/humoradmin): role-based admin panel for the data behind it all
