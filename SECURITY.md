# Security notes

## What is already in place

**Backend (Django)**
- Secret key, debug mode, allowed hosts, allowed websites (CORS) and the admin
  address are read from `backend/.env`, never from the code. The server refuses
  to start without a `SECRET_KEY`.
- `DEBUG` is **off unless you turn it on**. In production mode the site forces
  HTTPS, uses secure cookies and sends HSTS.
- The public API accepts JSON only, has no logins or cookies, and rate-limits
  every visitor (120 requests/minute; 10 enquiries/hour).
- Enquiry form: strict checks on every field, 2000-character limit on the
  message, a hidden spam-trap field, and the saved record is never sent back.
- Image uploads: only JPG, PNG and WebP, 8 MB maximum, saved under random names.
- Browsers are told not to embed the site in other pages, not to guess file
  types, and to send minimal referrer information.

**Frontend (React)**
- No raw HTML is ever inserted into pages, so visitor text cannot run as code.
- A Content Security Policy is added to the built site: scripts, images and data
  may only come from this site, the API, Unsplash, Google Fonts and Google Maps.
- Image addresses from the API are checked (web addresses only).
- API calls time out after 15 seconds, never send cookies, and only use fixed paths.
- The contact form limits and cleans every field before sending.
- `npm audit`: 0 known vulnerabilities (re-run it from time to time).

## Before going live (checklist)

1. In `backend/.env` set `DEBUG=False`, a **new** `SECRET_KEY`, your real
   `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS`
   (all `https://...`). See `backend/.env.example`.
2. Change `ADMIN_URL` to a private path, e.g. `studio-panel-x7k2/`.
3. Use a strong, unique password for the admin account.
4. Build the frontend with `VITE_API_BASE_URL` set to your `https://` API address
   (the Content Security Policy is generated from it).
5. If your photos are hosted somewhere other than your own site or the API,
   add that address to `img-src` in `frontend/vite.config.js`.
6. Serve the built site over HTTPS and add these headers on the web server
   (the dev/preview servers already send them):
   `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
   `Referrer-Policy: strict-origin-when-cross-origin`,
   `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`
7. Use a real database (PostgreSQL) and a shared cache (Redis) in production;
   SQLite and the default in-memory cache are for development. The rate limits
   only work across multiple server processes with a shared cache.
8. Run `python manage.py check --deploy` with the production `.env`.
9. Never share or commit `backend/.env`, `backend/db.sqlite3` or `backend/media/`.
10. Take regular backups of the database and the `media` folder.
