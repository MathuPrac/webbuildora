# WebBuildora — MERN Stack Website

A full-stack web agency website built with **MongoDB · Express · React · Node.js**.  
Styled with the Codewars-inspired **crimson + ember** theme. Delivering via **custom MERN code** and **WordPress**.

---

## Project structure

```
webbuildora/
├── client/          ← this folder — React 18 + Vite + Tailwind + shadcn/ui (plain JS/JSX)
└── server/          ← Express 4 + MongoDB/Mongoose 8 (plain JS, ESM)
```

---

## Client setup

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build → dist/
```

---

## Server setup

```bash
cd server
cp .env.example .env       # fill in MONGO_URI, JWT_SECRET, etc.
npm install
npm run dev                # http://localhost:5000
```

### API endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/api/health` | — | Health check |
| POST | `/api/contact` | — | Submit contact form (rate limited: 5/hr) |
| GET | `/api/blog` | — | Paginated posts (`?page=1&limit=9&category=SEO`) |
| GET | `/api/blog/:slug` | — | Single post |
| POST | `/api/blog` | JWT | Create post |
| PUT | `/api/blog/:id` | JWT | Update post |
| DELETE | `/api/blog/:id` | JWT | Delete post |
| GET | `/api/portfolio` | — | All projects (`?category=SaaS`) |
| POST | `/api/portfolio` | JWT | Create project |
| PUT | `/api/portfolio/:id` | JWT | Update project |
| DELETE | `/api/portfolio/:id` | JWT | Delete project |
| POST | `/api/auth/login` | — | Get JWT token |
| POST | `/api/auth/verify` | — | Verify JWT token |

---

## What's still to do

- [ ] Enable email notifications in `server/src/routes/contact.js` (Nodemailer stub ready)
- [ ] Set real `ADMIN_PASSWORD_HASH` in `.env` (`node -e "console.log(require('bcryptjs').hashSync('yourpassword',10))"`)
- [ ] Build admin UI (protected by JWT middleware)
- [ ] Seed MongoDB with initial blog + portfolio data
- [ ] Add SEO meta tags per page (react-helmet-async)
- [ ] Deploy: Vercel (client) + Railway or Render (server)

---

## Tech stack

**Frontend:** React 18, Vite 5, plain JavaScript/JSX, Tailwind CSS 3, shadcn/ui, React Router 6, Sonner toasts  
**Backend:** Node.js, Express 4, MongoDB + Mongoose 8, Helmet, express-rate-limit, CORS, Morgan, jsonwebtoken, bcryptjs  
**Delivery:** Custom MERN stack for web apps · WordPress/Elementor for CMS-first projects
