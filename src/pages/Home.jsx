import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import HeroBadge from '../components/HeroBadge.jsx'
import Footer from '../components/Footer.jsx'

const STATS = [
  { num: '48M+',  label: 'URLs Created' },
  { num: '120M+', label: 'IPs Logged' },
  { num: '99.9%', label: 'Uptime' },
  { num: '180+',  label: 'Countries' },
]

const FEATURES = [
  {
    title: 'IP Address Capture',
    desc:  'Instantly log the real IP address of anyone who opens your link, no sign-in required from them.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px] text-teal">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
  },
  {
    title: 'Geolocation Data',
    desc:  'See city, region, country, and ISP for every visitor — pinned to an interactive map.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px] text-teal">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
  {
    title: 'Device & Browser',
    desc:  'Detect OS, browser, screen size, and whether the click came from mobile or desktop.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px] text-teal">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
        <line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
  },
  {
    title: 'Real-Time Logs',
    desc:  'Watch clicks roll in live. Every event timestamped and stored for your review.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px] text-teal">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
  },
]

// Generate random short code
function generateShortCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase()
}

export default function Home() {
  const { isLoggedIn } = useAuth()
  const navigate = useNavigate()
  const [urlInput, setUrlInput] = useState('')

  // Create URL button - creates link and goes to combined page
  function handleCreateUrl() {
    if (!isLoggedIn) {
      navigate('/login')
      return
    }

    if (!urlInput.trim()) {
      alert('Please enter a URL first')
      return
    }

    // Generate link data
    const shortCode = generateShortCode()
    const trackingCode = Math.random().toString(36).substring(2, 8).toUpperCase()
    
    const linkData = {
      originalUrl: urlInput.startsWith('http') ? urlInput : `https://${urlInput}`,
      shortCode,
      trackingCode,
      shortUrl: `https://grabify.link/${shortCode}`,
      accessLink: `https://grabify.link/track/${trackingCode}`,
      createdAt: new Date().toISOString(),
    }

    // Navigate to combined page (Link Info + Results on same page)
    navigate('/link-tracker', { state: { linkData } })
  }

  // Tracking Code button - goes to same page but scrolls to results
  function handleTrackingCode() {
    if (!isLoggedIn) {
      navigate('/login')
      return
    }

    const input = urlInput.trim()
    
    if (!input) {
      alert('Please enter a tracking code or URL first')
      return
    }

    // Navigate to combined page with scrollToResults flag
    navigate('/link-tracker', { state: { trackingCode: input.toUpperCase(), scrollToResults: true } })
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-ink py-20 px-12 text-center relative overflow-hidden hero-grid hero-orb">
        <HeroBadge>Live tracking · Real-time data</HeroBadge>

        <h1 className="font-syne font-extrabold text-[clamp(2rem,5vw,3.4rem)] text-white leading-[1.12] tracking-[-1px] max-w-[740px] mx-auto mb-5 relative z-10">
          IP Logger &amp; URL Shortener —<br />
          <em className="not-italic text-teal-lt">Log, Shorten &amp; Track</em> Every Click
        </h1>

        <p className="text-[1.05rem] font-light text-white/60 max-w-[540px] mx-auto mb-12 leading-[1.7] relative z-10">
          Create smart short links that silently capture visitor IP addresses, device info,
          and geolocation — all in one clean, real-time dashboard.
        </p>

        {/* URL card */}
        <div className="bg-white rounded-[20px] p-9 max-w-[680px] mx-auto relative z-10 shadow-card">
          <label className="block font-syne font-bold text-[.82rem] tracking-[.8px] uppercase text-muted mb-2.5">
            Paste URL or Tracking Code
          </label>
          <div className="flex items-center border-2 border-teal/18 rounded-xl overflow-hidden mb-6 focus-within:border-teal focus-within:shadow-[0_0_0_4px_rgba(26,140,130,.12)] transition-all">
            <span className="px-3.5 text-[.88rem] text-muted bg-ice h-[52px] grid place-items-center border-r-2 border-teal/18 whitespace-nowrap font-medium">
              https://
            </span>
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleCreateUrl()}
              placeholder="example.com/your-long-link-here OR paste tracking code"
              className="flex-1 h-[52px] border-none outline-none px-4 font-dm text-[.97rem] text-ink bg-transparent placeholder:text-[#aabec4]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            <button
              onClick={handleCreateUrl}
              className="h-[52px] bg-gradient-to-br from-teal to-teal-lt text-white border-none rounded-xl font-syne font-bold text-[.9rem] cursor-pointer flex items-center justify-center gap-2 shadow-teal-md hover:shadow-teal-lg hover:brightness-110 hover:-translate-y-0.5 transition-all"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round" className="w-[17px] h-[17px]">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
              </svg>
              Create URL
            </button>
            <button
              onClick={handleTrackingCode}
              className="h-[52px] bg-ice text-teal border-2 border-teal/18 rounded-xl font-syne font-bold text-[.9rem] cursor-pointer flex items-center justify-center gap-2 hover:bg-[#d2ecea] hover:border-teal hover:-translate-y-0.5 transition-all"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round" className="w-[17px] h-[17px]">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
              Tracking Code
            </button>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <div className="flex justify-center gap-14 py-8 px-12 bg-ice border-b border-teal/18 flex-wrap">
        {STATS.map(({ num, label }) => (
          <div key={label} className="text-center">
            <p className="font-syne font-extrabold text-[1.7rem] text-teal">{num}</p>
            <p className="text-[.8rem] font-medium text-muted tracking-[.4px] uppercase">{label}</p>
          </div>
        ))}
      </div>

      {/* Features */}
      <section className="py-20 px-12 max-w-[1100px] mx-auto">
        <p className="font-syne font-bold text-[.78rem] tracking-[1.2px] uppercase text-teal mb-2.5">Why Traxalon</p>
        <h2 className="font-syne font-extrabold text-[clamp(1.6rem,3vw,2.4rem)] text-ink tracking-[-0.5px] mb-3.5">
          Everything you need to track visitors
        </h2>
        <p className="text-[.97rem] text-muted leading-[1.7] max-w-[480px] mb-14">
          Simple, powerful tools to turn any link into a full intelligence report on who clicked it.
        </p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
          {FEATURES.map(({ title, desc, icon }) => (
            <div
              key={title}
              className="bg-white border-[1.5px] border-teal/18 rounded-2xl p-7 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(26,140,130,.12)] hover:border-teal transition-all"
            >
              <div className="w-[46px] h-[46px] bg-ice rounded-xl grid place-items-center mb-4">
                {icon}
              </div>
              <h3 className="font-syne font-bold text-[1rem] text-ink mb-2">{title}</h3>
              <p className="text-[.88rem] text-muted leading-[1.65]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  )
}
