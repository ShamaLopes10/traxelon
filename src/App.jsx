import { Routes, Route, Navigate } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import CreditsModal from './components/CreditsModal.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Login from './pages/Login.jsx'
import LinkTracker from './pages/LinkTracker.jsx'
import { useAuth } from './context/AuthContext.jsx'

// Route guard: redirect logged-in users away from /login
function PublicRoute({ children }) {
  const { isLoggedIn } = useAuth()
  return isLoggedIn ? <Navigate to="/" replace /> : children
}

// Route guard: redirect non-logged-in users to /login
function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAuth()
  return isLoggedIn ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/about"   element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        {/* Protected route - Combined Link Info + Results page */}
        <Route
          path="/link-tracker"
          element={
            <ProtectedRoute>
              <LinkTracker />
            </ProtectedRoute>
          }
        />
        {/* Catch-all → Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CreditsModal />
    </>
  )
}
