# Easy Yoke

A small, global, faith-based peer support community. People write short notes, reply with kindness or a passage, sit in anonymous circles, and listen to a shared Bible reading.

The name lives in one file: `src/config/app.ts`. Change `name` there to rename the product.

This is a first version you can click through with demo people already in the room. It uses free, local tools only: Next.js, Prisma, SQLite, the public-domain King James Version, and a short original tone for background music.

## Run it

You need Node.js 20 or newer.

```bash
cp .env.example .env
npm install
npm run setup
npm run dev
```

Open [http://localhost:4721](http://localhost:4721).

`npm run setup` creates the database and fills it with demo people, notes, replies, circles, and listening rooms. You can run it again if you want a fresh room.

## Click through it

On the sign-in page, every demo person uses the password `demo1234`. One tap is enough.

- **Amara** (appears as Quiet Harbor) has notes, a profile with skills and people she walks with, and a place in the circle Morning light.
- **Kevin** (appears as Kept Light) is the caretaker. His desk is at `/admin`.

Try this path:

1. Enter as Amara.
2. Read the feed. Open the note about the cup, or the one that mentions self-harm (a care note and a link to [findahelpline.com](https://findahelpline.com) appear there).
3. On a note, choose a reply type or a one-tap consolation. Suggested passages sit beside the reply box. Insert one.
4. Open her profile for skills, badges, and the people she walks with.
5. Open Circles, then Morning light. You will see goals, check-ins, a welcome-back, a partner, and a conversation.
6. Open Listen, then Evening psalm. Turn on the reading voice and the soft music. The volume slider can mute it. Everyone in the room follows the same line.
7. Enter as Kevin and open Care to see the moderation queue.

## What is anonymous

Each person has a private name and a quiet community name with an abstract portrait. Circles, listening rooms, and posts default to the quiet name. Other people see a region and a flag, never a city. Matching does not prefer the same country. When someone is in another region, the app says they are from far away.

## Accountability circles

Circles hold about 5 to 12 people around one situation. Inside, members keep small goals, check in daily or weekly, see a gentle streak, and get a partner. A missed day says welcome back, not a scolding. Members can encourage one another, offer a passage, and start a listening room together.

## Scripture

Passages are King James Version, which is in the public domain. There are at least 15 passages for each situation. The soft background tone in `public/audio/still.wav` was generated for this app.

## Useful commands

```bash
npm run dev        # the app, on port 4721
npm run setup      # database and demo data
npm run seed:clear # remove example people and their activity
npm run lint
```

Every example person, note, reply, circle, and listening room is marked `isSeed`. `npm run seed:clear` deletes those records so a real launch does not keep the sample community. It leaves the King James library and the situation labels in place. Run it before you invite real people. `npm run setup` builds the example room again.

Demo sign-in buttons are on only while `DEMO_LOGIN=true` in `.env`. Turn that off if you ever put this on a public server. Change `AUTH_SECRET` at the same time.

## A public demo on Render

`render.yaml` is a free web service. Render needs the code on GitHub, GitLab, or Bitbucket. This project’s day-to-day remote is not one of those, so connect a GitHub repo first, then open:

`https://dashboard.render.com/blueprint/new?repo=https://github.com/YOUR_NAME/soft-yoke`

Build command: `npm install --include=dev && npx prisma generate && npm run build`

Start command: `npm run start:demo`

Environment:

- `DATABASE_URL` = `file:./dev.db`
- `DEMO_LOGIN` = `true`
- `AUTH_SECRET` = a long random string

The free disk is temporary. Each time the service starts, `start:demo` loads the example data again. That is right for a demo and wrong for a real community. Before a real launch, change the start command to `npm start`, run `npm run seed:clear` once, and turn `DEMO_LOGIN` off. Demo password for every example person: `demo1234`.

## A later version

Worth leaving for later: a native iPhone app, live voice in the listening rooms, more languages, email when you are away from the app, a larger caretaker team, and password reset by email. This version keeps care inside the app, on purpose.
