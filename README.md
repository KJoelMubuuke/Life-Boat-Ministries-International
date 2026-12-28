# Life Boat Ministries International

[![CI](https://github.com/KJoelMubuuke/Life-Boat-Ministries-International/actions/workflows/ci.yml/badge.svg)](https://github.com/KJoelMubuuke/Life-Boat-Ministries-International/actions/workflows/ci.yml)

The website of a church in Tororo District, Uganda. Visitors can read about the church and its ministries, find service times and events, learn how to give, and send a message.

**[Live site](https://life-boat-ministries-international.vercel.app)** · Next.js 16 · React 19 · TypeScript · Tailwind CSS 4

![Church members](public/church/church_members.png)

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Contact form

Set these variables in `.env.local`, and in the hosting settings for the live site:

| Variable | Purpose | Default |
|---|---|---|
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` | Mail account that sends the messages | none |
| `SMTP_PORT` | Mail server port | `587` |
| `SMTP_FROM` | Sender address | `SMTP_USER` |
| `CONTACT_RECIPIENT` | Who receives the messages | `SMTP_USER` |

Without them the form asks visitors to call or email instead. It never reports a message as sent when it was not.

## Structure

| Path | Responsibility |
|---|---|
| `app` | Pages and the contact API route |
| `components` | Shared interface components |
| `lib/contact/message.ts` | Rules for a valid message |
| `lib/contact/send-message.ts` | Use case: check the message and send it |
| `lib/contact/smtp-mailer.ts` | Sends by SMTP. The use case only knows its interface. |

## Tests

```bash
npm test
npm run lint
npm run typecheck
```

They cover the contact form, and check that every internal link and image exists.
