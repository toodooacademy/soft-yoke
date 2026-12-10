# Easy Yoke

A small, global, faith-based peer support community. People write short notes, reply with kindness or a passage, sit in anonymous circles, and listen to a shared Bible reading.

The name lives in one file: `src/config/app.ts`. Change `name` there to rename the product.

It uses free, local tools only: Next.js, Prisma, SQLite, the public-domain King James Version, and a short original tone for background music. A new room starts empty of people. The library, plain words, topics, reading plans, music, and crisis resources are still there.

## Run it

You need Node.js 20 or newer.

```bash
cp .env.example .env
npm install
npm run setup
npm run dev
```

Open [http://localhost:4721](http://localhost:4721).

`npm run setup` creates the database and loads the King James library, plain words, and situation labels. It does not add example people. Sign up with a new account to use the app.

## A first caretaker

The Care desk (`/admin`) and one-time password-reset codes need an account with caretaker access. People can still reset a password with the recovery question they chose when they joined.

1. Sign up in the app.
2. Promote that account: `npx tsx scripts/make-caretaker.ts you@example.com`

To create the caretaker during setup instead, set `CARETAKER_EMAIL`, `CARETAKER_PASSWORD` (8 or more characters), and `CARETAKER_NAME`, then run `npm run setup` again. An account made that way has no recovery question, so keep the password.

## Click through it

1. Create a quiet name.
2. The feed, circles, and listening rooms start empty. Share a note, or open a circle.
3. Inside a circle, Listen together starts a shared reading. Read aloud is always available, with a sleep timer and soft music.
4. Open Care only after the account has been promoted. Reports wait there. A caretaker can make a one-time reset code.

## What is anonymous

Each person has a private name and a quiet community name with an abstract portrait. Circles, listening rooms, and posts default to the quiet name. Other people see a region and a flag, never a city. Matching does not prefer the same country. When someone is in another region, the app says they are from far away.

## Accountability circles

Circles hold about 5 to 12 people around one situation. Inside, members keep small goals, check in daily or weekly, see a gentle streak, and get a partner. A missed day says welcome back, not a scolding. Members can encourage one another, offer a passage, and start a listening room together.

## Scripture

Passages are King James Version, which is in the public domain. There are at least 15 passages for each situation. The soft background tone in `public/audio/still.wav` was generated for this app.

## Useful commands

```bash
npm run dev        # the app, on port 4721
npm run setup      # database and the passage library
npm run seed:clear # remove example people and their activity, if any remain
npm run caretaker -- you@example.com
npm run lint
```

`npm run seed:clear` deletes records marked `isSeed` (example people and what they did). It leaves the King James library and the situation labels in place. `npm run setup` does that cleanup as well, then refreshes the library. It does not add example people.

`npm run seed:demo` rebuilds the old example room and wipes the database. Leave that off for a real community.

Demo sign-in buttons appear only while `DEMO_LOGIN=true` and example people exist. Leave `DEMO_LOGIN` off on a public server. Change `AUTH_SECRET` at the same time.

## A public demo on Render

`render.yaml` is a free web service. Render needs the code on GitHub, GitLab, or Bitbucket. This project’s day-to-day remote is not one of those, so connect a GitHub repo first, then open:

`https://dashboard.render.com/blueprint/new?repo=https://github.com/YOUR_NAME/soft-yoke`

Build command: `npm install --include=dev && npx prisma generate && npm run build`

Start command today: `npm run start:demo`

Environment:

- `DATABASE_URL` = `file:./dev.db`
- `DEMO_LOGIN` = `false`
- `AUTH_SECRET` = a long random string
- Optional: `CARETAKER_EMAIL`, `CARETAKER_PASSWORD`, `CARETAKER_NAME`

The free disk is temporary. Each time the service starts, `start:demo` refreshes the passage library and removes leftover example people. It does not create sample accounts, and it does not delete real accounts that are still on the disk. Set `DEMO_LOGIN` to `false`. Do not set `SEED_DEMO`.

`npm start` alone does not load the library, so a fresh disk would open with no passages. Keep a start command that runs `prisma/seed.ts` until the database lives on a disk that survives restarts. Then you can switch the start command to `npm start`.

## A later version

Worth leaving for later: a native iPhone app, live voice in the listening rooms, more languages, email when you are away from the app, a larger caretaker team, and password reset by email. This version keeps care inside the app, on purpose.
