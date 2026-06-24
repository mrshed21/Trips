# 📋 Frontend Project Analysis Report — Bus Trip Booking System

> **Analysis-only report. No files were modified, created, or deleted.**

---

## 1. Technology Stack

| Category | Technology | Version | Notes |
|----------|-----------|---------|-------|
| **Framework** | React | `^18.2.0` | |
| **Build Tool** | Vite | `^7.2.6` | Configured with `@` alias → `src/` |
| **Routing** | react-router-dom | `^7.11.0` | Also has `react-router ^7.9.6` (redundant) |
| **State Management** | React Context API | — | Only `DataContext` for dashboard. **No global auth state.** |
| **HTTP Client** | Native `fetch` | — | **No axios installed.** |
| **UI / Styling** | Tailwind CSS | `^3.4.0` | `darkMode: "class"`, custom primary/secondary colors |
| **UI Libraries** | `@material-tailwind/react` `^2.1.10`<br>`@mui/material` `^7.3.6` + `@emotion/react`<br>`@heroicons/react` `^2.2.0`<br>`react-icons` `^4.12.0` | — | Mixed UI libraries (Material-Tailwind for dashboard, MUI installed but barely used) |
| **Notifications** | react-toastify | `^11.0.5` | |
| **Animation** | AOS | `^2.3.4` | |
| **Carousel** | react-slick + slick-carousel | `^0.29.0` / `^1.8.1` | |
| **Form Library** | **None** | — | Forms use plain `useState` + manual handlers |
| **Validation Library** | **None** | — | Hand-written inline validation only |
| **Env Variables** | **Not configured** | — | No `.env` file, no `import.meta.env` usage anywhere |

---

## 2. Folder Structure

```
Trips/
├── index.html                  # Entry HTML (RTL Arabic, lang="ar" dir="rtl")
├── package.json                # Deps & scripts (dev/build/lint/preview)
├── vite.config.js              # Vite config (@ → src alias)
├── tailwind.config.js          # Tailwind theme (primary/secondary colors)
├── postcss.config.js
├── .eslintrc.cjs
├── docs/                       # ⭐ Backend API documentation
│   ├── README.md               # Arabic API reference
│   └── postman_collection.json # Full endpoint collection
├── public/
│   └── vite.svg
└── src/
    ├── main.jsx                # App bootstrap (renders <Router/> only)
    ├── App.jsx                 # Homepage layout (composes landing sections)
    ├── Router.jsx              # All route definitions
    ├── index.css              # Tailwind directives + custom CSS
    ├── assets/                # Static images (products/, website/, best/, folder-image/)
    ├── data/
    │   └── data.js            # ⚠️ Hardcoded trip mock data (7 items)
    └── components/
        ├── Navbar/            # Top nav bar + DarkMode toggle
        ├── Hero/              # Homepage hero banner
        ├── Trips/             # Trips listing + details pages
        ├── BestTrips/         # Featured trips section
        ├── Banner/            # Promotional banner
        ├── Subscribe/         # Newsletter subscribe
        ├── Testimonials/      # Customer testimonials
        ├── ContactUs/         # Contact form
        ├── Popup/             # Order popup (newsletter-like)
        ├── login/             # Login + Register forms ⚠️ (wrong APIs)
        ├── ChatBot/           # Chatbot UI (5 files)
        └── Dashboard/         # Admin panel ⚠️ (from "Medi Shop" template)
            ├── DashboardComponents/
            │   ├── DataContext.jsx    # Dashboard data fetching context
            │   ├── SharedLyout.jsx    # Dashboard layout shell + <Outlet/>
            │   └── Sidebar.jsx        # Admin sidebar nav
            └── Pages/
                ├── MainDashboard.jsx
                ├── Users/             # UsersList, AddNewUser, UpdateUser
                └── Products/          # ProductsList, AddNewProduct, UpdateProduct
```

### Important Folder Purposes
- **`src/data/data.js`** — Hardcoded array of 7 mock trips (fields: `brand`, `IName`, `price`, `weight`, `color`, `description`). **Not connected to any API.**
- **`src/components/Dashboard/`** — An entire admin dashboard **repurposed from a medical products store** ("Medi Shop"). It calls a different, unrelated backend and manages "products" — not trips or bookings.
- **`docs/`** — The only correct source of truth: describes the deployed backend (`http://localhost:5000`) with `/api/auth`, `/api/users`, `/api/trips`, `/api/bookings`.

---

## 3. Routing Analysis

All routes defined in `src/Router.jsx` via `BrowserRouter`:

| Path | Component | Type |
|------|-----------|------|
| `/` | `App` (homepage) | Public landing |
| `/Trips` | `Trips` | Section page |
| `/BestTrips` | `BestTrips` | Section page |
| `/testimonials` | `Testimonials` | Section page |
| `/ContactUs` | `ContactUs` | Section page |
| `/Details` | `Details` | Trips grid (all trips) |
| `/Det/:brand` | `DetSlug` | Trip detail + booking form |
| `/banner`, `/navbar`, `/popup`, `/subscribe` | Individual components | Debug/demo routes |
| `/login` | `Login` | Auth page ⚠️ |
| `/register` | `Register` | Auth page ⚠️ |
| `/chatbot`, `/chat` | ChatBot pages | Feature pages |
| `/Dashboard` | `MainDashboard` → `<Outlet/>` | Admin shell |
| `/Dashboard/Users` | `UsersList` | Admin CRUD |
| `/Dashboard/Users/addnew` | `AddNewUser` | Admin create |
| `/Dashboard/Users/Update/:id` | `UpdateUser` | Admin edit |
| `/Dashboard/Products` | `ProductsList` | Admin CRUD ⚠️ (should be Trips) |
| `/Dashboard/Products/addnew` | `AddNewProduct` | ⚠️ (should be Add Trip) |
| `/Dashboard/Products/Update/:id` | `UpdateProduct` | ⚠️ (should be Edit Trip) |

### Existing vs Missing Pages

**Exists:** Homepage, Trips listing, Trip detail (static), Login, Register (broken), Admin Users CRUD (wrong API), Admin Products CRUD (wrong domain — should be Trips), Chatbot.

**Missing:**
- ❌ **My Bookings page** (`/my-bookings`) — user's own bookings
- ❌ **Admin Bookings management** (`/Dashboard/Bookings`)
- ❌ **Admin Dashboard stats** (`/Dashboard` overview with `/api/bookings/stats`)
- ❌ **Trip management** (currently misnamed "Products")
- ❌ **Profile page** (`/profile` — update-profile / change-password)
- ❌ **Proper Trip details page** wired to `/api/trips/:id`
- ❌ **Login/Register success/logout flow** (no auth context)
- ❌ **404 / NotFound** route

---

## 4. Authentication Analysis

| Aspect | Status | Details |
|--------|--------|---------|
| **Auth System** | ⚠️ **Broken / Mismatched** | Login exists but targets the **wrong backend** |
| **Login Page** | ⚠️ Exists but wrong API | `Login.jsx` POSTs to `https://med-api-wine.vercel.app/api/users/login` — an unrelated deployed API. Correct endpoint is `POST /api/auth/login`. Field mapping is also wrong (sends `Email`/`Password`, backend expects `email`/`password`). |
| **Register Page** | ⚠️ Exists but wrong API | `Register.jsx` POSTs to `http://localhost/SmartKey/Backend/api/users/` — a completely different project. Should be `POST /api/auth/register` with `{fullName, phone, email, password}`. |
| **Route Protection** | ❌ **None** | No `ProtectedRoute`, no `RequireAuth`, no role guards. `/Dashboard` is accessible to anyone. |
| **Token Storage** | ⚠️ Partial | `Login.jsx` does `localStorage.setItem("token", data.token)` — but it reads the wrong response shape and nothing else consumes the token. No logout removes it. |
| **Auth Context** | ❌ **None** | No `AuthContext`/`AuthProvider`. User state not shared across the app. Navbar always shows "تسجيل دخول" regardless of login state. |
| **Token Attachment** | ❌ **None** | No mechanism to attach `Authorization: Bearer <token>` to requests. All `fetch` calls omit auth headers. |

---

## 5. API Integration Analysis

| Aspect | Status | Details |
|--------|--------|---------|
| **API Service Layer** | ❌ **None** | Every component calls `fetch(...)` inline with hardcoded URLs. No `src/services/` or `src/api/` folder. |
| **Axios Instance** | ❌ **None** | axios is **not even installed**. Only native `fetch` is used. |
| **Interceptors** | ❌ **None** | No request interceptor to inject Bearer token; no response interceptor to handle 401/token expiry. |
| **Env Variables** | ❌ **None** | No `.env`, no `.env.example`, zero `import.meta.env` usage. URLs are hardcoded. |
| **Backend Base URL** | ❌ Wrong | Backend docs say `http://localhost:5000`. Frontend currently hits **3 different hardcoded endpoints**: `med-api-wine.vercel.app`, `localhost/SmartKey/Backend`, and none point to the trips API. |
| **Response Handling** | ⚠️ Inconsistent | Components assume raw arrays (`result` directly), but the trips backend wraps responses in `{ success, message, data, meta }`. All current code would break against the real API. |

---

## 6. State Management Analysis

| Aspect | Status | Details |
|--------|--------|---------|
| **Approach** | React Context + local `useState` | No Redux/Zustand/Jotai. |
| **Existing Context** | `DataContext` (dashboard only) | Provides `productsData`, `usersData`, `fetchProducts`, `fetchUsers`. **Scoped to the Dashboard layout only** — wrapped inside `SharedLyout`, not at app root. |
| **Auth State** | ❌ **None** | No global user/auth state anywhere. |
| **Booking/Cart State** | ❌ **None** | The booking form in `DetSlug.jsx` is uncontrolled and does nothing on submit (no `onSubmit` handler, no API call). |
| **Trips State** | ❌ **Static** | Trips read from `src/data/data.js` (hardcoded array), never from API. |

---

## 7. Existing Pages

| Page | Exists | Complete | Needs Backend Integration |
|------|--------|----------|---------------------------|
| Home / Landing (`/`) | ✅ | ✅ Visual only | ⚠️ Trips section should pull from API |
| Trips listing (`/Trips`, `/Details`) | ✅ | ⚠️ Static data | ✅ **Must connect to** `GET /api/trips` |
| Trip detail (`/Det/:brand`) | ✅ | ⚠️ Static + non-functional booking form | ✅ **Must use** `GET /api/trips/:id` + `POST /api/bookings` |
| Best Trips (`/BestTrips`) | ✅ | ✅ Visual only | ⚠️ Optional API filter |
| Login (`/login`) | ✅ | ❌ Wrong API | ✅ **Rewire to** `POST /api/auth/login` |
| Register (`/register`) | ✅ | ❌ Wrong API | ✅ **Rewire to** `POST /api/auth/register` |
| Contact Us (`/ContactUs`) | ✅ | ✅ Static form | ❌ No backend contact endpoint documented |
| Admin: Users CRUD | ✅ | ⚠️ Works vs wrong API | ✅ **Rewire to** `/api/users` (admin) |
| Admin: Products CRUD | ✅ | ⚠️ Wrong domain entirely | ✅ **Replace with Trips CRUD** (`/api/trips`) |
| Admin: Bookings | ❌ | ❌ | ✅ **Must build** (`GET /api/bookings`, `/stats`) |
| Admin: Dashboard overview | ⚠️ Stub | ❌ Just shows "DashBoard" text | ✅ **Must build** with stats |
| My Bookings | ❌ | ❌ | ✅ **Must build** (`GET /api/bookings/my-bookings`) |
| Profile | ❌ | ❌ | ✅ **Must build** (`/api/auth/me`, `update-profile`) |
| Chatbot | ✅ | ⚠️ UI only (no backend AI) | ❌ Out of scope |

---

## 8. Components Analysis

### Reusable / Section Components
| Component | Purpose | API/State |
|-----------|---------|-----------|
| `Navbar/Navbar.jsx` | Top navigation with links + dark mode toggle + login link | None. **Always shows login even when authenticated.** |
| `Navbar/DarkMode.jsx` | Dark/light theme toggle (persisted in localStorage) | localStorage only |
| `Hero/Hero.jsx` | Homepage hero banner with CTA | Props: `handleOrderPopup` |
| `Trips/Trips.jsx` | Homepage trips preview grid (4 hardcoded items) | None — local array |
| `Trips/Details.jsx` | Full trips grid from `data.js` | Reads static `Data` |
| `Trips/DetSlug.jsx` | Trip detail + **non-functional booking form** | Reads static `Data`, form has no submit logic |
| `BestTrips/BestTrips.jsx` | Featured trips carousel | Props: `handleOrderPopup` |
| `Banner/Banner.jsx` | Promo banner | None |
| `Subscribe/Subscribe.jsx` | Newsletter input | None |
| `Testimonials/Testimonials.jsx` | Reviews carousel | None |
| `ContactUs/ContactUs.jsx` | Contact form | None (no submit) |
| `Popup/Popup.jsx` | Modal popup | Props: `orderPopup`, `setOrderPopup` |
| `ChatBot/*` | Chatbot UI (icon, form, messages, page) | None |

### Dashboard Components
| Component | Purpose | Issue |
|-----------|---------|-------|
| `DashboardComponents/SharedLyout.jsx` | Dashboard layout shell with `<Outlet/>`, wraps `DataProvider` | Renders `ToastContainer` here |
| `DashboardComponents/Sidebar.jsx` | Admin sidebar nav | Links to "Products"/"Orders"/"Users" — labels need to become Trips/Bookings/Users |
| `DashboardComponents/DataContext.jsx` | Fetches users + products | ⚠️ Fetches from `med-api-wine.vercel.app` (wrong). Needs trips + bookings. |
| `Pages/Users/*` | Users list/add/update | ⚠️ Field names (`UserName`, `IsAdmin`) don't match backend (`fullName`, `role`). No auth header. `UpdateUser` uses `PUT` but backend expects `PATCH`. |
| `Pages/Products/*` | Products list/add/update | ⚠️ Entirely wrong domain — must become Trips management. |

---

## 9. Missing Features

### 1. User Registration
- ❌ Rewire `Register.jsx` to `POST /api/auth/register`
- ❌ Add fields: `fullName`, `phone`, `email`, `password` (currently has UserName/Email/Password/IsAdmin)
- ❌ Add validation (phone format, password strength)
- ❌ Handle `{ success, data: { token, user } }` response
- ❌ Auto-login + redirect after register

### 2. Login
- ❌ Rewire `Login.jsx` to `POST /api/auth/login` with `{ email, password }`
- ❌ Store token + user in **AuthContext** (not just raw localStorage)
- ❌ Update Navbar to show user name / logout when authenticated
- ❌ Role-based redirect (admin → `/Dashboard`, user → `/`)

### 3. Trips Listing
- ❌ Replace `data.js` with `GET /api/trips` (paginated, `meta` object)
- ❌ Add search/filter UI: `departureCity`, `arrivalCity`, `date` query params
- ❌ Handle loading/error/empty states
- ❌ Map backend fields (`departureCity`, `arrivalCity`, `departureDate`, `price`, `availableSeats`) to UI

### 4. Trip Details
- ❌ Rewire `DetSlug.jsx` to `GET /api/trips/:id` (use `id` not `brand` slug)
- ❌ Display real fields: route, date, times, price, available vs total seats, status
- ❌ Show available seats dynamically

### 5. Booking Creation
- ❌ Implement `POST /api/bookings` with `{ tripId, seats }`
- ❌ Auth-gate the booking form (must be logged in)
- ❌ Seat selection UI (quantity at minimum)
- ❌ Handle success → redirect to My Bookings
- ❌ Handle errors (no seats, already booked)

### 6. User Bookings
- ❌ **New page** `/my-bookings` calling `GET /api/bookings/my-bookings`
- ❌ Booking cards with status, cancel action
- ❌ `PATCH /api/bookings/:id/cancel`

### 7. Admin Dashboard
- ❌ **New overview page** with `GET /api/bookings/stats`
- ❌ Stat cards (total bookings, revenue, active trips, users)
- ❌ Charts/recent activity

### 8. User Management
- ⚠️ Exists but needs rewire to `/api/users` (admin, Bearer token)
- ❌ Fix field names (`fullName`, `phone`, `email`, `role`, `isActive`)
- ❌ Replace `PUT` with `PATCH`; add `toggle-status` action
- ❌ Pagination using `meta` object

### 9. Trip Management
- ❌ **Replace "Products" CRUD with "Trips" CRUD**
- ❌ `GET/POST/PATCH/DELETE /api/trips`
- ❌ Trip form fields: `departureCity`, `arrivalCity`, `departureDate`, `departureTime`, `arrivalTime`, `price`, `totalSeats`, `description`, `status`

### 10. Booking Management
- ❌ **New admin page** `/Dashboard/Bookings` → `GET /api/bookings`
- ❌ Filters by `status`, `tripId`
- ❌ Cancel bookings (`PATCH /api/bookings/:id/cancel`)

### Cross-cutting (missing everywhere)
- ❌ **AuthContext / AuthProvider** (global user + token)
- ❌ **Protected routes** (user + admin guards)
- ❌ **axios instance** with request/response interceptors (Bearer token, 401 redirect)
- ❌ **`.env` + `import.meta.env.VITE_API_URL`**
- ❌ **API service layer** (`src/services/auth.service.js`, `trips.service.js`, etc.)
- ❌ **Form validation** library (recommend react-hook-form + yup/zod)
- ❌ **Logout** (clear token, reset state)
- ❌ **404 NotFound** route
- ❌ **Pagination** component using backend `meta`

---

## 10. Integration Plan (Recommended Order)

### Phase 0 — Foundation (do this first, everything depends on it)
1. Create `.env` and `.env.example` with `VITE_API_URL=http://localhost:5000/api`
2. Install `axios`
3. Create `src/services/api.js` — axios instance with `baseURL: import.meta.env.VITE_API_URL`, request interceptor (inject `Bearer token` from localStorage), response interceptor (unwrap `data`, handle 401 → redirect `/login`)
4. Create `src/context/AuthContext.jsx` — `{ user, token, login(), register(), logout(), isAdmin }`, persist token in localStorage, expose `useAuth()` hook
5. Wrap app with `<AuthProvider>` in `main.jsx`
6. Create `src/components/ProtectedRoute.jsx` + `src/components/AdminRoute.jsx`
7. Refactor `Router.jsx` to wrap protected/admin routes with guards

### Phase 1 — Authentication
8. Rewire `Login.jsx` → `POST /api/auth/login` (field `email`/`password`), store in AuthContext, role-based redirect
9. Rewire `Register.jsx` → `POST /api/auth/register` (`fullName`/`phone`/`email`/`password`)
10. Update `Navbar.jsx` — show user name + logout when authenticated; hide login link
11. Add logout function (clear token, navigate `/`)

### Phase 2 — Trips (Public)
12. Create `src/services/trips.service.js` (`getAll`, `getById`)
13. Refactor `Trips.jsx` + `Details.jsx` to fetch from `GET /api/trips` with search/filter params
14. Add loading/error/empty + pagination UI
15. Refactor `DetSlug.jsx` → `GET /api/trips/:id` (change route param from `:brand` to `:id`)
16. Map backend fields to UI

### Phase 3 — Booking (User)
17. Create `src/services/bookings.service.js` (`create`, `getMine`, `cancel`)
18. Implement booking form in trip detail → `POST /api/bookings` `{ tripId, seats }`, auth-gated
19. Create `src/pages/MyBookings.jsx` → `GET /api/bookings/my-bookings`
20. Add cancel action → `PATCH /api/bookings/:id/cancel`
21. Add route `/my-bookings` + Navbar link

### Phase 4 — Admin: Users
22. Create `src/services/users.service.js`
23. Rewire `UsersList`, `AddNewUser`, `UpdateUser` to `/api/users` with Bearer admin token
24. Fix field names (`fullName`, `phone`, `role`, `isActive`), switch `PUT`→`PATCH`
25. Add `toggle-status` action + pagination

### Phase 5 — Admin: Trips (replace Products)
26. Repurpose `ProductsList` → `TripsList` (`GET /api/trips?status=active`)
27. Repurpose `AddNewProduct` → `AddNewTrip` (`POST /api/trips`)
28. Repurpose `UpdateProduct` → `UpdateTrip` (`PATCH /api/trips/:id`)
29. Update Sidebar links + routes (`/Dashboard/Trips`)
30. Refactor `DataContext` (or replace) to fetch trips + bookings

### Phase 6 — Admin: Bookings + Overview
31. Create `src/pages/admin/BookingsList.jsx` (`GET /api/bookings`)
32. Create `src/pages/admin/DashboardOverview.jsx` (`GET /api/bookings/stats`)
33. Wire into Sidebar + Router
34. Make `/Dashboard` show overview instead of stub text

### Phase 7 — Polish
35. Profile page (`/api/auth/me`, `update-profile`, `change-password`)
36. 404 NotFound route
37. Consistent error/loading components
38. Remove dead routes (`/banner`, `/navbar`, `/popup`, `/subscribe`)

---

### Files That Will Likely Need Modification
| File | Reason |
|------|--------|
| `src/main.jsx` | Wrap app with `<AuthProvider>` |
| `src/Router.jsx` | Add guards, new routes, fix `:brand`→`:id`, add 404 |
| `src/App.jsx` | Possibly fetch featured trips from API |
| `src/components/Navbar/Navbar.jsx` | Conditional login/logout, user name, My Bookings link |
| `src/components/login/Login.jsx` | Rewire to `/api/auth/login` + AuthContext |
| `src/components/login/Register.jsx` | Rewire to `/api/auth/register` + new fields |
| `src/components/Trips/Trips.jsx` | Fetch from `GET /api/trips` |
| `src/components/Trips/Details.jsx` | Fetch from `GET /api/trips` |
| `src/components/Trips/DetSlug.jsx` | `GET /api/trips/:id` + implement booking submit |
| `src/components/Dashboard/DashboardComponents/DataContext.jsx` | Replace with trips/bookings, correct URL, auth headers |
| `src/components/Dashboard/DashboardComponents/Sidebar.jsx` | Rename Products→Trips, add Bookings, fix logo text |
| `src/components/Dashboard/DashboardComponents/SharedLyout.jsx` | Possibly move ToastContainer, auth checks |
| `src/components/Dashboard/Pages/MainDashboard.jsx` | Add stats overview |
| `src/components/Dashboard/Pages/Users/UsersList.jsx` | Rewire to `/api/users`, fix fields, pagination |
| `src/components/Dashboard/Pages/Users/AddNewUser.jsx` | Rewire + field names |
| `src/components/Dashboard/Pages/Users/UpdateUser.jsx` | `PATCH`, field names |
| `src/components/Dashboard/Pages/Products/ProductsList.jsx` | → Trips list |
| `src/components/Dashboard/Pages/Products/AddNewProduct.jsx` | → Add trip form |
| `src/components/Dashboard/Pages/Products/UpdateProduct.jsx` | → Edit trip form |
| `src/data/data.js` | Deprecated (remove or keep as fallback) |
| `package.json` | Add `axios` (and optional form/validation libs) |

### New Files That Should Be Created
| File | Purpose |
|------|---------|
| `.env` / `.env.example` | `VITE_API_URL=http://localhost:5000/api` |
| `src/services/api.js` | Axios instance + interceptors |
| `src/services/auth.service.js` | register/login/me/updateProfile/changePassword |
| `src/services/trips.service.js` | CRUD + filters |
| `src/services/bookings.service.js` | create/getMine/cancel/getAll/stats |
| `src/services/users.service.js` | Admin CRUD + toggle-status |
| `src/context/AuthContext.jsx` | Global auth state + `useAuth()` |
| `src/components/ProtectedRoute.jsx` | User route guard |
| `src/components/AdminRoute.jsx` | Admin role guard |
| `src/components/Spinner.jsx` | Loading indicator |
| `src/components/Pagination.jsx` | Reusable pagination (uses `meta`) |
| `src/components/ErrorState.jsx` / `EmptyState.jsx` | UX helpers |
| `src/pages/MyBookings.jsx` | User's bookings |
| `src/pages/Profile.jsx` | Profile + change password |
| `src/pages/NotFound.jsx` | 404 |
| `src/components/Dashboard/Pages/Trips/TripsList.jsx` | Admin trips table (replaces Products) |
| `src/components/Dashboard/Pages/Trips/AddNewTrip.jsx` | Create trip |
| `src/components/Dashboard/Pages/Trips/UpdateTrip.jsx` | Edit trip |
| `src/components/Dashboard/Pages/Bookings/BookingsList.jsx` | Admin bookings |
| `src/components/Dashboard/Pages/Bookings/BookingStats.jsx` | Admin overview stats |

### Potential Risks & Architectural Issues
1. **🔴 Three different hardcoded APIs** — `Login.jsx`, `Register.jsx`, and `DataContext.jsx` each call a different unrelated backend. Every API call must be audited and rewired.
2. **🔴 Field-name mismatch** — Frontend uses `UserName`/`Email`/`Password`/`IsAdmin`; backend uses `fullName`/`phone`/`email`/`password`/`role`. Bulk rename required across dashboard.
3. **🔴 HTTP method mismatch** — `UpdateUser.jsx` uses `PUT`, but backend exposes only `PATCH`. Will fail.
4. **🔴 Response shape mismatch** — Components expect raw arrays; backend returns `{ success, message, data, meta }`. All response parsing must change.
5. **🟠 No auth headers** — All admin endpoints require `Authorization: Bearer <token>`. Without the interceptor layer, every request 401s.
6. **🟠 Dashboard is a foreign template** — "Medi Shop" medical-product admin. Conceptually misaligned (Products ≠ Trips). Renaming/restructuring is safer than patching.
7. **🟠 No route protection** — `/Dashboard` is publicly accessible; trivial security hole.
8. **🟠 Redundant route-param** — `DetSlug` uses `:brand` (non-unique) to find trips. Must become `:id` to match `GET /api/trips/:id`.
8. **🟠 Redundant route-param** — `DetSlug` uses `:brand` (non-unique) to find trips. Must become `:id` to match `GET /api/trips/:id`.
9. **🟡 RTL + mixed UI libs** — Arabic RTL layout with Material-Tailwind, MUI, heroicons, react-icons, and slick all together. Risk of style/layout conflicts; MUI is installed but barely used (dead weight).
10. **🟡 Duplicate router packages** — Both `react-router` and `react-router-dom` v7 listed; only `react-router-dom` is needed.
11. **🟡 No env config** — Hardcoded URLs make environment switching (dev/staging/prod) impossible without code edits.
12. **🟡 Non-functional booking form** — `DetSlug` form has no submit handler; users cannot actually book today.
13. **🟡 Token leakage** — Full user object stored in localStorage; sensitive data at rest. Prefer storing only the token + fetching `/api/auth/me` on load.
14. **🟡 No global error/loading pattern** — Each component handles (or ignores) errors differently; inconsistent UX.
15. **🟡 Package version drift** — `react` 18.2 paired with very recent `vite` 7, `react-router` 7, `@mui/material` 7. Verify peer-dependency compatibility before building.

---

**Bottom line:** The frontend is a visually-built Arabic trip-booking landing page **with no real backend integration**, plus an admin dashboard imported from an unrelated medical-products project. The highest-priority work is establishing the **axios + AuthContext + ProtectedRoute foundation (Phase 0)** — virtually every feature depends on it.