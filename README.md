# TrackPulse — React + Vite + Tailwind CSS

Production-ready React migration of the TrackPulse IP Logger & URL Tracker frontend.

## Tech Stack

| Tool | Purpose |
|------|---------|
| **Vite** | Build tool & dev server |
| **React 18** | UI framework |
| **React Router v6** | Client-side routing |
| **React Hook Form** | Form state & validation |
| **Tailwind CSS v3** | Utility-first styling |

## Project Structure

```
src/
├── components/
│   ├── Nav.jsx           # Sticky nav — reads auth state from context
│   ├── Footer.jsx        # Shared footer
│   ├── HeroBadge.jsx     # Animated pill badge used in heroes
│   └── CreditsModal.jsx  # Portal modal for credits management
├── context/
│   └── AuthContext.jsx   # Global auth + credits state (useAuth hook)
├── pages/
│   ├── Home.jsx          # Landing page with URL tool
│   ├── About.jsx         # Team, mission, values
│   ├── Contact.jsx       # Contact form + FAQ accordion
│   └── Login.jsx         # Sign in / Create account tabs
├── styles/
│   └── globals.css       # Tailwind directives + custom CSS utilities
├── App.jsx               # Route definitions + PublicRoute guard
└── main.jsx              # React DOM entry point
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Demo Login

Use these credentials on the login page to demo the authenticated state:

- **Email:** `demo@trackpulse.io`
- **Password:** `demo123`

Or register a new account — any email + 8-char password works.

## Key Patterns

### Auth state
All authentication state lives in `AuthContext`. Access it anywhere with:
```jsx
import { useAuth } from '../context/AuthContext.jsx'
const { isLoggedIn, currentUser, userCredits, loginSuccess, logout } = useAuth()
```

### Protected actions
The `PublicRoute` wrapper in `App.jsx` redirects logged-in users away from `/login`.
For feature-gating inside pages, check `isLoggedIn` from `useAuth()` directly.

### Adding a new page
1. Create `src/pages/NewPage.jsx`
2. Add `<Route path="/new-page" element={<NewPage />} />` in `App.jsx`
3. Add a `<NavLink>` entry in `Nav.jsx`

### Credits system
Credits are stored as `userCredits` in `AuthContext`. Call `addCredits(amount)` to increment. The `CreditsModal` is rendered as a portal in `App.jsx` and toggled via `openCreditsModal()` / `closeCreditsModal()` from context.
