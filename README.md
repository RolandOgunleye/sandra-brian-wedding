# Brian & Sandra — Wedding Website

React + Vite + plain CSS. Frontend only for now.

## Run it

Needs Node 20.19 or newer.

```
npm install
npm run dev      # open the URL it prints
npm test         # guest lookup, registry %, countdown
npm run build    # production build in dist/
```

## Where to edit

| What | File |
|---|---|
| Names, dates, schedule, guests, registry, FAQ, colours, page list | `src/data/wedding.js` |
| Real photos | put files in `public/images/`, then in `wedding.js` replace `ph('…')` with `'/images/your-file.jpg'` |
| Look and feel (dark/light themes) | `src/index.css` |
| One page | `src/pages/<Page>.jsx` |
| Nav, envelope, carousel, icons, footer | `src/components.jsx` |
| Helpers (guest lookup, calendar download, storage) | `src/lib.js` |

## What is real and what is a demo

- **RSVP** is saved in the guest's browser (`localStorage`), so it survives a reload on that device only. You won't see it until there is a backend.
- **Guest lookup** uses the 3 sample guests in `wedding.js`.
- **Registry payments, guest photos, guest book, menu choices and song requests** live only in the open page and reset on reload.

Next step for a live site: a small backend (or a service like Supabase) for RSVPs and uploads, and Stripe for the registry.
