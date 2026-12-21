# Easy Yoke — App Store Connect copy

Paste these into App Store Connect. The public site is `https://soft-yoke.onrender.com`.

## Name

Easy Yoke

## Subtitle

A quiet place to be heard

## Description

Easy Yoke is a small, faith-based peer support community.

Write a short note under a quiet name. Reply with kindness or a passage from the King James Version. Sit in a circle of a few people. Read a shared passage, and rest with thirty original calm tracks.

Your email, password, and recovery answer stay private. Other people see a quiet name, not your address. If you turn location on, the app keeps a rounded nearby area and never an exact place. There are no ads, and your data is not sold.

Easy Yoke is peer support. It is not a doctor, a counselor, or a crisis service. Free 24-hour lines are inside Help.

Objectionable content and abusive users are not allowed. You can report a note or a reply to caretakers, and you can block a quiet name so their notes and replies leave your view. You can delete your account, your notes, and the rest of your personal data from the You tab.

## Keywords

faith,prayer,bible,kjv,grief,peer support,community,journal,calm,circles

## Support URL

https://soft-yoke.onrender.com/support

## Privacy Policy URL

https://soft-yoke.onrender.com/privacy

## Marketing URL

https://soft-yoke.onrender.com

## Age rating guidance

Recommend **17+**.

People can post their own words. Notes may mention grief, fear, despair, family, or health. The app is not medical treatment and does not provide unrestricted web browsing. It does link to crisis lines and findahelpline.com from Help.

In the questionnaire, treat user-generated content as unrestricted text with moderation: in-app report, in-app block, and caretaker review. There are no ads, no purchases, no accounts for children, and no precise location.

## App Review notes

Easy Yoke is a native iOS client for a peer-support community. It is not a wrapped website. Tabs, pull to refresh, haptics, and the iOS share sheet are native.

The server is on Render’s free plan and may sleep. The app shows a calm “room is waking up” state and tries again. Please allow about a minute on the first open.

There is no preloaded demo account, so the room is not filled with sample people.

Suggested review path:

1. Create a quiet name on Join. The Community Guidelines & Privacy checkbox is required.
2. Create a second account (or use a second device) and share a short note.
3. From the first account, open that note. Report sends it to caretakers. Block hides that quiet name’s notes and replies immediately.
4. On You, Blocked users lists the quiet name. Unblock brings their notes back.
5. On You, Delete my account asks for a confirmation, then deletes the account, sessions, and personal data and signs out.
6. Privacy, Community Guidelines, and Support are public: https://soft-yoke.onrender.com/privacy , /terms , and /support . Help lists crisis lines at /help .

Contact: support@toodooacademy.com

Bundle ID: `com.toodooacademy.easyoke`

Sign in with the Apple Developer account that owns the toodoo team. This repo does not store the Apple Team ID. After `eas login`, run `eas init` in `mobile/` so the project is linked to that Expo account, then:

```bash
cd mobile
npm install
npx eas build --platform ios --profile production
npx eas submit --platform ios --profile production
```

`eas.json` has development (simulator), preview (internal device), and production (App Store) profiles. Set `EXPO_PUBLIC_API_URL` only if the API is not `https://soft-yoke.onrender.com`.
