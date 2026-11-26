# Hari Prasath P — Personal Portfolio

Personal portfolio website for **Hari Prasath P** (`Aspiring Cloud Engineer | Cloud Computing | Docker | Python Backends`).

## Architecture

This repository is a monorepo with two main applications plus containerization and CI configuration:

```text
User ──► Frontend (Vercel / React + Vite)
              │
              │ HTTPS REST API (POST /api/contact, GET /api/health)
              ▼
         Backend API (Render / Node.js + Express)
              ├──► MongoDB Atlas (persists Contact records)
              └──► Resend HTTP API (notifies hariprasath5107@gmail.com with visitor Reply-To)
```

- `/client` — React + Vite single-page frontend styled with Tailwind CSS, animated with Framer Motion, and icons from `lucide-react` (deployed to **Vercel**).
- `/server` — Node.js + Express backend with Mongoose, `express-validator`, `helmet`, CORS allowlisting, rate limiting (`5` contact submissions/IP/hour), and **Resend** HTTP API notifications (deployed to **Render**).
- `docker-compose.yml` — Local multi-container setup wiring the Nginx client and Express server.
- `.github/workflows/ci.yml` — GitHub Actions CI pipeline for `/client` and `/server`.

---

## Editing Portfolio Content (`portfolio.js`)

All portfolio content is centralized in [`client/src/data/portfolio.js`](client/src/data/portfolio.js) so you can update text, links, and entries without editing React components:

- **`personal` & `hero`**: Name, tagline, location, phone, email, LinkedIn, GitHub, and resume path.
- **`about`**: Summary paragraph and the 3 quick-fact cards.
- **`skills`**: Ordered list (`1–11`) with exact category names and proficiency/context labels.
- **`currentlyLearning`**: The 5 active learning items.
- **`projects`**: Array of project cards. Update `links.liveDemo` and `links.github` with your live URLs, or append a new object to render another project card automatically.
- **`education` & `events`**: Timeline entries and event counts.

To replace the placeholder photo and resume:
- Photo slot: replace `client/src/assets/profile.jpg`
- Resume download: replace `client/public/resume.pdf`

---

## Environment Variables

Copy the example files before running locally (never commit `.env` files):

### Client (`client/.env.example`)

| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_API_URL` | Base URL of the Express backend API | `http://localhost:5000` |

### Server (`server/.env.example`)

| Variable | Description | Example |
| :--- | :--- | :--- |
| `PORT` | Port the Express server listens on | `5000` |
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://...` |
| `RESEND_API_KEY` | API key from Resend for HTTP email delivery | `re_...` |
| `OWNER_EMAIL` | Destination inbox for contact notifications | `hariprasath5107@gmail.com` |
| `FRONTEND_URL` | Comma-separated allowed CORS origin(s) | `https://your-portfolio.vercel.app` |
| `MAIL_FROM` | Sender identity for Resend emails | `Portfolio Contact <onboarding@resend.dev>` |

---

## Local Development

### Run Without Docker

```bash
# 1. Start the backend
cd server
cp .env.example .env   # Fill in MONGODB_URI and RESEND_API_KEY
npm install
npm run dev

# 2. Start the frontend (in a second terminal)
cd client
cp .env.example .env
npm install
npm run dev
```

### Run With Docker Compose

```bash
cp server/.env.example server/.env   # Fill in MONGODB_URI and RESEND_API_KEY
docker compose up --build
```

- Frontend (Nginx): `http://localhost:5173`
- Backend API (Express): `http://localhost:5000` (`GET /api/health`)

---

## How This Portfolio Is Deployed

### Docker & CI/CD

- **Docker**:
  - `client/Dockerfile` uses a multi-stage build (`node:22-alpine` compiles `dist/`, then `nginx:1.27-alpine` serves static files with gzip and SPA fallback via `client/nginx.conf`).
  - `server/Dockerfile` uses a multi-stage `node:22-alpine` build (`npm ci --omit=dev` followed by a minimal non-root `node` runtime).
- **CI/CD**:
  - `.github/workflows/ci.yml` runs on every push and pull request to `main`, installing dependencies and running `npm run build` in `/client` alongside `npm ci` and `node --check` syntax validation across `/server/src`.

### Cloud Deployment Order (Atlas → Render → Vercel → Render)

1. **MongoDB Atlas**:
   - Create a cluster and database user, copy the connection string (`MONGODB_URI`), and allow **`0.0.0.0/0`** under **Network Access** so Render's dynamic IPs can connect.
2. **Backend on Render**:
   - Create a new **Web Service** connected to your GitHub repo.
   - Set **Root Directory** to `server`, **Build Command** to `npm install`, and **Start Command** to `npm start`.
   - Add environment variables: `MONGODB_URI`, `RESEND_API_KEY`, `OWNER_EMAIL`, `FRONTEND_URL` (temporarily `http://localhost:5173`), and `MAIL_FROM`.
   - Deploy and copy the generated Render URL (e.g., `https://your-api.onrender.com`).
3. **Frontend on Vercel**:
   - Import the same GitHub repository in **Vercel**.
   - Set **Root Directory** to `client` and **Framework Preset** to `Vite` (no `vercel.json` is needed since navigation uses in-page hash anchors).
   - Add `VITE_API_URL` set to your Render backend URL, then deploy (or redeploy after adding the variable).
4. **Update CORS on Render**:
   - Copy your live Vercel URL into Render's `FRONTEND_URL` environment variable and trigger a manual redeploy of the Render service so CORS permits requests from your Vercel domain.
