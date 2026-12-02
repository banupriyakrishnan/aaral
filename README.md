# AARAL MOBILES – Landing Page

HTML + Tailwind CSS + Node.js (Express).

## Run
```
npm install
npm run dev      # Tailwind watch + server with auto-reload → http://localhost:3000
npm run build    # build minified CSS for production
npm start        # production server (PORT env var supported)
```

## How leads work
The form opens WhatsApp (wa.me/919344412001) with name, phone and need pre-filled,
**and** saves each lead to `data/enquiries.jsonl` via `POST /api/enquiry`.
If the server endpoint isn't available (e.g. static hosting), WhatsApp still works.

## Before going live (owner to do)
1. **Reviews** – in `public/index.html` find `PASTE REAL GOOGLE REVIEW HERE` and paste
   real reviews from the Google Business profile (exact name, rating, text). Never invent.
   Unfilled placeholder cards are auto-hidden on the live site.
2. **EMI** – remove the "EMI Available" trust item if not offered (marked `OWNER TO CONFIRM`).
3. **Store timings** – add them in the Visit section (marked `OWNER TO CONFIRM`).
4. **Photos** – replace `public/images/hero.svg`, `poco.svg`, `oppo.svg`, `watch.svg`,
   `repair.svg` with real store/product photos (keep the same names or update the `src`).
5. **Prices** – update the product cards when offers change.
