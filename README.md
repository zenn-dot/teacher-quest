# Teacher Quest: The Grade Adventure

Vue 3 + TypeScript + Vite. Needs Node.js 22.12 or newer.

    npm install
    npm run dev        # local development
    npm run build      # production site in dist/

## Receiving the teacher's answer (required before you share the link)

Until this is set up, the site tells the teacher "Your answer was not sent"
and offers to copy the text.

### Formspree

1. Create a free account at https://formspree.io and add a new form with your email.
2. Copy the form's endpoint URL (https://formspree.io/f/...).
3. Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT=` to that URL.

### Or Web3Forms

1. Get an access key for your email at https://web3forms.com.
2. In `.env` set `VITE_FORM_ENDPOINT=https://api.web3forms.com/submit`
   and `VITE_FORM_ACCESS_KEY=` to your key.

Optional: `VITE_CONTACT_EMAIL=` adds an "Email it instead" link as a backup.

Values are read at build time, so rebuild after changing them. They are visible
to anyone who inspects the site, so never put a password or secret key there.

You receive: decision, chosen assignment, and the teacher's message.

## Publishing

- Netlify or Vercel: import the project, build command `npm run build`, output
  folder `dist`, and add the same variables in the site's environment settings.
- Any static host: upload the contents of `dist/`.

After publishing, send yourself a test response from the live link and check
that it arrives (also look in spam).

## Where to edit

- Quest texts: `src/data/quests.ts`
- Screens: `src/views/`
- Colours and fonts: the top of `src/style.css`
- Character images: `src/assets/characters/`
