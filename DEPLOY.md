# Putting the website online (free preview for the client)

Three free services work together:

| Part | Service | What it hosts |
|---|---|---|
| Website (React) | **Vercel** (or Netlify) | the pages visitors see |
| API + admin (Django) | **Render** | projects, enquiries, the admin panel, the database |
| Project photos | **Cloudinary** | photos you upload in the admin (free hosts erase their own disk) |

Everything is already prepared in this folder. You only need to create the
accounts and click through the steps below (about 30 minutes).

---

## 1. Put the code on GitHub

1. Create a free account at github.com, then create a **new private repository**
   (no README, no .gitignore).
2. In a terminal inside the `vastushilp-website` folder:

   ```
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```

   The code is already committed. Secrets (`.env`), the database and photos are
   **not** included.

## 2. Cloudinary (photo storage)

1. Sign up free at cloudinary.com.
2. On the dashboard, open **API Keys** and copy the **API environment variable**.
   It looks like `cloudinary://123456:abcdef@yourcloudname`.
   Keep it for step 3.

## 3. Render (the API)

1. Sign up free at render.com with your GitHub account.
2. **New +  →  Blueprint**, choose your repository. Render reads `render.yaml`
   and proposes the web service and database.
3. It asks for the values marked "fill in". Enter:

   | Name | Value |
   |---|---|
   | `CLOUDINARY_URL` | the value from step 2 |
   | `DJANGO_SUPERUSER_USERNAME` | your admin username |
   | `DJANGO_SUPERUSER_EMAIL` | your email |
   | `DJANGO_SUPERUSER_PASSWORD` | a **strong** password (this is your admin login) |
   | `ADMIN_URL` | a private path, e.g. `studio-panel-x7k2/` (keep the trailing `/`) |
   | `CORS_ALLOWED_ORIGINS` | `https://placeholder.example` (changed in step 5) |
   | `CSRF_TRUSTED_ORIGINS` | `https://placeholder.example` (changed in step 5) |

4. Click **Apply**. The first deploy takes a few minutes. When it is live, open
   `https://YOUR-API.onrender.com/api/projects/`. You should see `[]`.
   Note this address.

## 4. Vercel (the website)

1. Sign up free at vercel.com with your GitHub account.
2. **Add New → Project**, choose the repository.
3. Set **Root Directory** to `frontend`.
4. Under **Environment Variables** add:
   `VITE_API_BASE_URL` = `https://YOUR-API.onrender.com/api`
5. Click **Deploy**. You get an address like `https://your-project.vercel.app`.

(Netlify works too: base directory `frontend`, build command `npm run build`,
publish directory `dist`, same environment variable.)

## 5. Connect the two

Back on Render, open the service → **Environment** and change:

- `CORS_ALLOWED_ORIGINS` = your **Vercel** address, `https://your-project.vercel.app`
  (this is what lets the website talk to the API)
- `CSRF_TRUSTED_ORIGINS` = your **Render** address, `https://YOUR-API.onrender.com`
  (this is for logging in to the admin; only needed if the admin login shows
  "CSRF verification failed")

(no trailing slashes). Render redeploys by itself.

## 6. Add the content

1. Open `https://YOUR-API.onrender.com/<ADMIN_URL>` (for example
   `/studio-panel-x7k2/`) and log in with the username and password from step 3.
2. **Projects → Add**: fill in the details, tick **Featured** for the ones on the
   Home page, and add photos in the images section.
3. Enquiries sent from the Contact page appear under **Enquiries**.

## 7. Check before sending the link to the client

- [ ] Every page opens, and refreshing a page such as `/projects` still works
- [ ] Projects show with photos; a project page opens
- [ ] Send a test enquiry from the Contact page and find it in the admin
- [ ] The call and WhatsApp links dial the right numbers
- [ ] On a phone: menu, Projects, Contact form

## Free-plan behaviour to know about

- **The API sleeps after about 15 minutes without visitors.** The first page
  load after a sleep can take up to a minute. Open the site yourself a minute
  before showing the client.
- **The free Render database is temporary** (it expires after a limited time,
  at the time of writing 30 days). Fine for a preview; use a paid plan or another
  database for the real launch. Check Render's current free-plan terms.
- Free plans suit a preview, not a launch.

## Still showing placeholder content (fix before the client sees it)

- Stock photos from Unsplash (replace through `frontend/src/data/images.js`)
- Instagram / Facebook links and handles (`frontend/src/data/studio.js`)
- FAQ answers, "How we work" text and the "What's included" lists
- The architect photo on the About page is someone else's stock portrait
