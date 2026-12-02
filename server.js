/**
 * AARAL MOBILES – landing page server
 * - Serves the static site from /public (gzip + caching)
 * - POST /api/enquiry : stores form enquiries in data/enquiries.jsonl
 *   (the form ALSO opens WhatsApp, so leads still reach the owner if this fails)
 */
const path = require('path');
const fs = require('fs');
const express = require('express');
const compression = require('compression');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const LEADS_FILE = path.join(DATA_DIR, 'enquiries.jsonl');
const NEEDS = ['Buy a new phone', 'Repair', 'Accessories', 'Exchange offer'];

fs.mkdirSync(DATA_DIR, { recursive: true });

app.disable('x-powered-by');
app.use(compression());
app.use(express.json({ limit: '5kb' }));

// Basic security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

app.use(
  express.static(path.join(__dirname, 'public'), {
    extensions: ['html'],
    setHeaders(res, filePath) {
      if (/\.(html|css|js)$/.test(filePath)) {
        // Always re-check, so page/style updates show immediately (ETag keeps it fast)
        res.setHeader('Cache-Control', 'no-cache');
      } else if (/\.(svg|png|jpe?g|webp)$/.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=86400');
      }
    },
  })
);

// Very small in-memory rate limit: 5 enquiries / 10 min per IP
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

app.post('/api/enquiry', (req, res) => {
  if (rateLimited(req.ip)) return res.status(429).json({ ok: false, error: 'Too many requests' });

  const name = String(req.body?.name || '').trim().slice(0, 60);
  const phone = String(req.body?.phone || '').replace(/\D/g, '');
  const need = String(req.body?.need || '');
  const source = String(req.body?.source || '').slice(0, 30);

  if (name.length < 2) return res.status(400).json({ ok: false, error: 'Invalid name' });
  if (!/^[6-9]\d{9}$/.test(phone)) return res.status(400).json({ ok: false, error: 'Invalid phone' });
  if (!NEEDS.includes(need)) return res.status(400).json({ ok: false, error: 'Invalid option' });

  const lead = { at: new Date().toISOString(), name, phone, need, source };
  fs.appendFile(LEADS_FILE, JSON.stringify(lead) + '\n', (err) => {
    if (err) console.error('Could not save enquiry', err);
  });
  console.log('New enquiry:', lead);
  res.json({ ok: true });
});

app.get('/healthz', (req, res) => res.send('ok'));

app.use((req, res) => res.status(404).sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () => console.log(`AARAL MOBILES site running at http://localhost:${PORT}`));
