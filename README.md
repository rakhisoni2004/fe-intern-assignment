# Scalable Web App — Frontend + Backend (JWT Auth, Dashboard, CRUD)

A professional, modern full‑stack assignment built with:

- **Frontend:** React 18 (Vite), React Router, TailwindCSS
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt
- **Security:** Password hashing, JWT auth middleware, input validation, CORS, Helmet, centralized error handler
- **Features:** Auth (register/login/logout), protected routes, profile fetch/update, tasks CRUD with search & filter
- **Extras:** Axios interceptor, clean UI components, modular file structure, Postman collection

## Screens (Frontend)
- Login / Register (with client & server validation)
- Dashboard (protected): profile summary, quick stats
- Tasks: Create, Read, Update, Delete + search & filter
- Profile: View & update name/email/password
- Logout

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env
# edit .env with your values
npm install
npm run dev
```
By default it runs on `http://localhost:5000`.

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```
By default Vite runs on `http://localhost:5173`.

### 3) Postman
Import `postman/assignment.postman_collection.json` into Postman and use the sample requests.

---

## Backend Environment (.env)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/fe_intern_assignment
JWT_SECRET=supersecret_jwt_key_change_me
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

## Scripts
**Backend**
- `npm run dev` — dev with nodemon
- `npm start` — production

**Frontend**
- `npm run dev` — dev server
- `npm run build` — build
- `npm run preview` — preview build

---

## Scaling Notes (High Level)

- **Frontend**
  - Component library and layout primitives keep styles consistent. Use **atomic components** and **feature modules** under `src/features/*` as app grows.
  - Use **React Query** (or RTK Query) for server state (add easily) to handle caching, retries, and optimistic updates.
  - Add **role-based access** guards; use route loaders for data prefetch.
  - E2E tests with Playwright/Cypress; unit tests with Vitest/RTL.

- **Backend**
  - Split routes by domain, keep services in `/services` for business logic (thin controllers).
  - Input validation via Zod/Joi at the edges; sanitize inputs; enforce rate limiting and request size limits.
  - Observability: add pino/winston logging, metrics (Prometheus), tracing (OpenTelemetry).
  - Scale DB with indexes on frequent filters (e.g., `owner`, `status`, `createdAt`). Use paging & cursor-based pagination.
  - Stateless API—**JWT** fits horizontal scaling. For refresh tokens, consider a short-lived access token + refresh token store (Redis).

- **Security**
  - Store secrets in a vault; configure CORS allow‑list; set Helmet; enforce HTTPS in production.
  - Hash with bcrypt (cost factor 10–12). Never log sensitive data.
  - Validate JWT on protected routes; use `POST /auth/refresh` in advanced setups.

- **Deployment**
  - Containerize (Dockerfiles included easily); CI/CD (GitHub Actions) with test/lint/build.
  - Serve frontend via CDN; backend behind a reverse proxy (NGINX) with TLS termination.
  - Use environment-specific configs.

---

## Folder Structure

```
fe-intern-assignment/
├─ backend/
│  ├─ src/
│  │  ├─ index.js
│  │  ├─ config.js
│  │  ├─ db.js
│  │  ├─ middleware/
│  │  │  ├─ auth.js
│  │  │  └─ errorHandler.js
│  │  ├─ models/
│  │  │  ├─ User.js
│  │  │  └─ Task.js
│  │  ├─ routes/
│  │  │  ├─ auth.js
│  │  │  ├─ users.js
│  │  │  └─ tasks.js
│  │  └─ validators/
│  │     ├─ auth.js
│  │     ├─ tasks.js
│  │     └─ users.js
│  ├─ package.json
│  └─ .env.example
├─ frontend/
│  ├─ index.html
│  ├─ package.json
│  ├─ postcss.config.js
│  ├─ tailwind.config.js
│  ├─ vite.config.js
│  └─ src/
│     ├─ main.jsx
│     ├─ App.jsx
│     ├─ index.css
│     ├─ api/axios.js
│     ├─ components/
│     │  ├─ Button.jsx
│     │  ├─ Card.jsx
│     │  ├─ Input.jsx
│     │  ├─ Navbar.jsx
│     │  └─ ProtectedRoute.jsx
│     ├─ context/AuthContext.jsx
│     └─ pages/
│        ├─ Login.jsx
│        ├─ Register.jsx
│        ├─ Dashboard.jsx
│        ├─ Profile.jsx
│        └─ Tasks.jsx
└─ postman/
   └─ assignment.postman_collection.json
```

Good luck!
