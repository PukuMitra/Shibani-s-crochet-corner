# Shibani's Crochet Corner
Run: `npm install` then `npm run dev` (build: `npm run build`, output in `dist/`).
- Add/edit products: `src/data/products.js` (photos go in `public/images/...`). `price: null` shows "Contact for Price".
- Categories: `src/data/categories.js`. WhatsApp number & Instagram URL: `src/utils/whatsapp.js` (Instagram link stays hidden until you add the URL).
- Hosting: `public/_redirects` (Netlify) and `vercel.json` handle page-refresh routing.
