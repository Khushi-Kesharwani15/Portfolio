# Khushi Kesharwani – MERN Portfolio (with Admin Panel)

A dynamic portfolio. All text, skills, projects, journey, services and certifications are stored in **MongoDB** and edited from a password-protected **/admin** panel. Visitors can send messages through the contact form, and you read them in the admin panel.

```
khushi-portfolio/
├── frontend/              React + Vite website and admin panel
│   ├── src/               components, Admin.jsx, api.js, starter content
│   ├── public/            resume PDF, favicon (put profile.jpg here)
│   ├── .env.example       VITE_API_URL
│   └── vercel.json        SPA routing for Vercel (public/_redirects for Netlify)
├── backend/               Express + MongoDB REST API
│   ├── server.js          entry point
│   ├── src/               config, models, routes, middleware, seed
│   └── .env.example       MONGODB_URI, ADMIN_PASSWORD, JWT_SECRET, CORS_ORIGIN
├── render.yaml            optional one-click backend deploy on Render
└── package.json           helper scripts (install:all, dev, ...)
```

## 1. Requirements
- Node.js 18 or newer (`node -v`)
- A MongoDB database: **either** MongoDB Community installed locally **or** a free MongoDB Atlas cluster

## 2. Run locally

```bash
# from the project root
npm run install:all          # installs root + backend + frontend dependencies

# create backend/.env from the template (skip if you already have one)
cp backend/.env.example backend/.env        # Windows PowerShell: Copy-Item backend\.env.example backend\.env
```

Open `backend/.env` and set:

| Variable | What to put |
|---|---|
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/portfolio` (local) or your Atlas string |
| `ADMIN_PASSWORD` | your admin login password (8+ characters) |
| `JWT_SECRET` | long random text: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `CORS_ORIGIN` | `http://localhost:5173` |

Start everything with one command:

```bash
npm run dev
```

Or in two terminals: `npm run dev:backend` and `npm run dev:frontend`.

- Website: http://localhost:5173
- Admin panel: http://localhost:5173/admin
- API health check: http://localhost:5000/api/health

On the first start the backend fills the database with the starter content automatically. Nothing else to run.

### Using MongoDB Atlas (free)
1. Create a free **M0** cluster at https://www.mongodb.com/atlas
2. *Database Access* → add a database user (username + password).
3. *Network Access* → add IP `0.0.0.0/0` (needed for Render/Vercel).
4. *Connect* → *Drivers* → copy the string, replace `<password>`, and add the database name:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority`
   (if the password has special characters like `@` or `#`, URL-encode them).

## 3. Admin panel
Go to `/admin`, log in with `ADMIN_PASSWORD`, edit any tab (Profile, About, Skills, Projects, Journey, Services, Certifications, Hero badges) and press **Save changes**. The website updates immediately. The **Messages** tab shows contact-form messages.

Handy commands (from the project root):
- `npm run seed` – add starter content only if the database is empty
- `npm --prefix backend run seed:reset` – overwrite everything with the starter content

Photo and screenshots: paste an image URL, or put the file in `frontend/public/` (e.g. `profile.jpg`) and use `/profile.jpg`.

## 4. Push to GitHub

```bash
git init
git add .
git status                    # check: .env must NOT be listed (only .env.example)
git commit -m "Initial commit: MERN portfolio with admin panel"
git branch -M main
git remote add origin https://github.com/<your-username>/khushi-portfolio.git
git push -u origin main
```
Create the empty repository on github.com first (no README/.gitignore). Never commit `.env`; it is already in `.gitignore`.

## 5. Deploy (free)

Deploy the **backend first**, then the frontend.

### Backend → Render
1. Render → *New* → *Web Service* → connect your GitHub repo.
2. Settings: **Root Directory** `backend`, **Build Command** `npm install`, **Start Command** `npm start`.
3. Environment variables:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = your Atlas string
   - `ADMIN_PASSWORD` = a strong password
   - `JWT_SECRET` = long random text
   - `CORS_ORIGIN` = your frontend URL (add after step below, e.g. `https://khushi-portfolio.vercel.app`)
4. Deploy and open `https://<your-service>.onrender.com/api/health` – it should show `{"status":"ok"}`.

(Free Render services sleep when idle; the first request can take up to a minute. The site shows starter content meanwhile and refreshes itself.)

### Frontend → Vercel (or Netlify)
1. Vercel → *Add New Project* → import the repo.
2. **Root Directory** `frontend`, Framework **Vite** (build `npm run build`, output `dist`).
3. Environment variable: `VITE_API_URL` = your Render URL (no trailing slash).
4. Deploy. Then go back to Render and set `CORS_ORIGIN` to the Vercel URL, and redeploy the backend.

Your site is at the Vercel URL and the admin panel at `<vercel-url>/admin`.

## Troubleshooting
- **"Could not connect to MongoDB"** – start MongoDB locally or fix `MONGODB_URI` / Atlas Network Access.
- **"Configuration error" on backend start** – a value in `backend/.env` is missing or still a `change-me` placeholder.
- **Admin says "Could not reach the server" after deploy** – wrong `VITE_API_URL`, or `CORS_ORIGIN` on Render doesn't match the frontend URL exactly (no trailing slash).
- **Login blocked** – 8 wrong attempts per 15 minutes per IP; wait and retry.
- Changed `.env` or Vercel variables? Restart the backend / redeploy the frontend (Vite reads variables at build time).
