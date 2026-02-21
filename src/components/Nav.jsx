import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Reusable logo SVG
function LogoIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2"
      strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px]">
      <circle cx="12" cy="12" r="3"/>
      <path d="M6.3 6.3a8 8 0 0 0 0 11.4"/>
      <path d="M17.7 6.3a8 8 0 0 1 0 11.4"/>
      <path d="M3.5 3.5a13 13 0 0 0 0 17"/>
      <path d="M20.5 3.5a13 13 0 0 1 0 17"/>
    </svg>
  )
}

export default function Nav() {
  const { isLoggedIn, currentUser, userCredits, logout, openCreditsModal } = useAuth()
  const navigate = useNavigate()

  return (
    <nav className="flex items-center justify-between px-12 h-[70px] bg-ink sticky top-0 z-[200] shadow-[0_2px_24px_rgba(0,0,0,.35)]">

      {/* Logo */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-3 text-left bg-transparent border-none cursor-pointer"
      >
        <div className="w-[38px] h-[38px] bg-gradient-to-br from-teal to-teal-lt rounded-[10px] grid place-items-center flex-shrink-0">
          <LogoIcon />
        </div>
        <span className="font-syne font-extrabold text-[1.35rem] text-white tracking-[-0.5px]">
          Tra<span className="text-teal-lt">xalon</span>
        </span>
      </button>

      {/* Right side */}
      <div className="flex items-center gap-8">

        {/* Nav links */}
        <ul className="flex items-center gap-8 list-none">
          {[
            { to: '/',        label: 'Home' },
            { to: '/about',   label: 'About Us' },
            { to: '/contact', label: 'Contact' },
          ].map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `nav-link${isActive ? ' active' : ''}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Post-login: Credits badge */}
        {isLoggedIn && (
          <button
            onClick={openCreditsModal}
            className="flex items-center gap-2 bg-teal/15 border border-teal/40 rounded-full px-3.5 py-1.5 cursor-pointer hover:bg-teal/25 hover:border-teal-lt transition-all"
          >
            <div className="w-[22px] h-[22px] bg-gradient-to-br from-[#f4a261] to-[#e76f51] rounded-full grid place-items-center flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            <span className="font-syne font-bold text-[.8rem] text-teal-lt tracking-[.3px]">
              <span className="text-[#f4a261]">{userCredits.toLocaleString()}</span> Credits
            </span>
          </button>
        )}

        {/* Post-login: User menu */}
        {isLoggedIn && currentUser && (
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-teal to-teal-lt rounded-full grid place-items-center font-syne font-extrabold text-[.85rem] text-white border-2 border-transparent hover:border-teal-lt transition-colors cursor-default">
              {currentUser.initials}
            </div>
            <span className="text-[.88rem] font-medium text-white/80 hidden sm:block">
              {currentUser.name.split(' ')[0]}
            </span>
            <button
              onClick={logout}
              className="text-[.82rem] text-white/40 border border-white/15 rounded-md px-2.5 py-1 hover:text-white/80 hover:border-white/35 transition-all font-dm cursor-pointer bg-transparent"
            >
              Log out
            </button>
          </div>
        )}

        {/* Pre-login: Login button */}
        {!isLoggedIn && (
          <button
            onClick={() => navigate('/login')}
            className="flex items-center gap-1.5 bg-gradient-to-br from-teal to-teal-lt text-white border-none rounded-[9px] px-5 py-2.5 font-syne font-bold text-[.85rem] cursor-pointer hover:brightness-110 hover:-translate-y-px transition-all shadow-teal-md"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
              strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
              <polyline points="10 17 15 12 10 7"/>
              <line x1="15" y1="12" x2="3" y2="12"/>
            </svg>
            Log In
          </button>
        )}
      </div>
    </nav>
  )
}
