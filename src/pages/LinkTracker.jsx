import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Footer from '../components/Footer.jsx'

// Mock click data generator
function generateMockClick() {
  const countries = ['United States', 'Germany', 'United Kingdom', 'France', 'Japan', 'Canada', 'Australia', 'India']
  const providers = ['Verizon', 'Deutsche Telekom', 'BT Group', 'Orange', 'NTT', 'Rogers', 'Telstra', 'Airtel']
  const browsers = ['Chrome', 'Safari', 'Firefox', 'Edge', 'Opera']
  const os = ['Windows 11', 'macOS', 'iOS', 'Android', 'Linux']
  const referrers = ['https://facebook.com', 'https://twitter.com', 'https://linkedin.com', 'Direct', 'https://google.com']

  const countryIdx = Math.floor(Math.random() * countries.length)
  const now = new Date()
  now.setMinutes(now.getMinutes() - Math.floor(Math.random() * 120))

  return {
    id: Date.now() + Math.random(),
    timestamp: now.toLocaleString('en-US', { 
      month: '2-digit',
      day: '2-digit', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true 
    }),
    ip: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    provider: providers[countryIdx],
    country: countries[countryIdx],
    userAgent: `${browsers[Math.floor(Math.random() * browsers.length)]} / ${os[Math.floor(Math.random() * os.length)]}`,
    referrer: referrers[Math.floor(Math.random() * referrers.length)],
    isBot: Math.random() < 0.1,
  }
}

export default function LinkTracker() {
  const location = useLocation()
  const navigate = useNavigate()
  const { isLoggedIn } = useAuth()
  const resultsRef = useRef(null)

  // Get data from navigation state
  const linkData = location.state?.linkData || {
    shortUrl: 'https://grabify.link/VU4V1F',
    trackingCode: location.state?.trackingCode || '5H2SCG',
    originalUrl: 'https://example.com',
  }
  
  const scrollToResults = location.state?.scrollToResults || false

  const [smartLogger, setSmartLogger] = useState(false)
  const [clicks, setClicks] = useState([])
  const [hideBots, setHideBots] = useState(false)
  const [sortField, setSortField] = useState('timestamp')
  const [sortAsc, setSortAsc] = useState(false)

  // Redirect if not logged in
  if (!isLoggedIn) {
    navigate('/login')
    return null
  }

  // Scroll to results section if tracking code was entered
  useEffect(() => {
    if (scrollToResults && resultsRef.current) {
      setTimeout(() => {
        resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }, [scrollToResults])

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
  }

  function simulateClick() {
    const newClick = generateMockClick()
    setClicks(prev => [newClick, ...prev])
  }

  function handleSort(field) {
    if (sortField === field) {
      setSortAsc(!sortAsc)
    } else {
      setSortField(field)
      setSortAsc(true)
    }
  }

  const displayedClicks = clicks
    .filter(click => !hideBots || !click.isBot)
    .sort((a, b) => {
      let valA = a[sortField]
      let valB = b[sortField]
      if (sortField === 'timestamp') {
        valA = new Date(valA).getTime()
        valB = new Date(valB).getTime()
      }
      return sortAsc ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1)
    })

  return (
    <>
      <div className="min-h-[calc(100vh-70px)] bg-gray-50">
        <div className="bg-gradient-to-r from-teal to-teal-lt h-2"></div>
        
        <div className="max-w-7xl mx-auto px-6 py-10">
          {/* Back button */}
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-muted hover:text-ink transition-colors mb-6 bg-transparent border-none cursor-pointer text-sm font-medium"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Home
          </button>

          {/* ════════════════════════════════════════════════════════════
              LINK INFORMATION SECTION (Screenshot 1)
          ════════════════════════════════════════════════════════════ */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 mb-8">
            {/* Header */}
            <div className="border-b border-gray-200 px-8 py-6">
              <div className="flex items-center justify-between">
                <h1 className="font-syne font-extrabold text-3xl text-ink">Link Information</h1>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                      strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <circle cx="18" cy="5" r="3"/>
                      <circle cx="6" cy="12" r="3"/>
                      <circle cx="18" cy="19" r="3"/>
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
                      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
                    </svg>
                    Share
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                      strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7 10 12 15 17 10"/>
                      <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                    Export
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-500 italic mt-2">(All custom links will stay active)</p>
            </div>

            {/* Link details */}
            <div className="px-8 py-6 space-y-5">
              {/* Original URL */}
              <div className="grid grid-cols-[200px_1fr] gap-4 items-center">
                <label className="font-semibold text-gray-700">Original URL</label>
                <div className="text-gray-600">{linkData.originalUrl}</div>
              </div>

              {/* New URL */}
              <div className="grid grid-cols-[200px_1fr] gap-4 items-center">
                <label className="font-semibold text-gray-700">New URL</label>
                <div className="flex items-center gap-3">
                  <code className="flex-1 bg-gray-50 px-4 py-2.5 rounded-lg border border-gray-200 font-mono text-sm text-gray-700">
                    {linkData.shortUrl}
                  </code>
                  <button
                    onClick={() => copyToClipboard(linkData.shortUrl)}
                    className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium text-gray-700 transition-colors"
                  >
                    Copy
                  </button>
                  <button className="px-4 py-2.5 bg-teal hover:bg-teal/90 text-white rounded-lg text-sm font-medium transition-colors">
                    Change domain / make a custom link
                  </button>
                </div>
              </div>

              {/* Other Links */}
              <div className="grid grid-cols-[200px_1fr] gap-4 items-center">
                <label className="font-semibold text-gray-700">Other Links</label>
                <button className="text-left px-4 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm text-gray-600 transition-colors w-fit">
                  View other link shorteners
                </button>
              </div>

              {/* Tracking Code */}
              <div className="grid grid-cols-[200px_1fr] gap-4 items-center">
                <label className="font-semibold text-gray-700">Tracking Code</label>
                <code className="font-mono text-sm text-gray-700 font-semibold">{linkData.trackingCode}</code>
              </div>

              {/* Access Link */}
              <div className="grid grid-cols-[200px_1fr] gap-4 items-center">
                <label className="font-semibold text-gray-700">Access Link</label>
                <button
                  onClick={() => resultsRef.current?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-left text-teal hover:text-teal-lt underline font-mono text-sm"
                >
                  {linkData.accessLink || `https://grabify.link/track/${linkData.trackingCode}`}
                </button>
              </div>

              {/* Smart Logger */}
              <div className="grid grid-cols-[200px_1fr] gap-4 items-center">
                <label className="font-semibold text-gray-700 flex items-center gap-2">
                  Smart Logger
                  <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">New!</span>
                  <button className="w-4 h-4 rounded-full bg-gray-400 text-white text-xs flex items-center justify-center">
                    ?
                  </button>
                </label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={smartLogger}
                    onChange={() => setSmartLogger(!smartLogger)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal"></div>
                </label>
              </div>

              {/* Note */}
              <div className="grid grid-cols-[200px_1fr] gap-4 items-start">
                <label className="font-semibold text-gray-700 pt-2">Note</label>
                <div className="text-gray-600">
                  Please <a href="/login" className="text-teal hover:underline">login</a> or{' '}
                  <a href="/login" className="text-teal hover:underline">register</a> to create a note.
                </div>
              </div>
            </div>
          </div>

          {/* ════════════════════════════════════════════════════════════
              RESULTS SECTION (Screenshot 2) - ON SAME PAGE BELOW
          ════════════════════════════════════════════════════════════ */}
          <div ref={resultsRef} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden scroll-mt-20">
            {/* Header */}
            <div className="border-b border-gray-200 px-8 py-6">
              <h1 className="font-syne font-extrabold text-3xl text-ink mb-4">
                Results: <span className="text-teal">{displayedClicks.length}</span>
              </h1>
              
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
                <p className="text-sm text-gray-700">
                  <strong>Note:</strong> If you have posted your link on Facebook, X, or in a URL shortener, you may see results from various "bots" (BitlyBot, FacebookBot, etc.)
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-3">
                    <strong>Hide your IP!</strong> -{' '}
                    <a href="#" className="text-teal hover:underline">
                      Click here to hide your IP from Grabify and stay anonymous online
                    </a>.
                  </p>
                  
                  <label className="flex items-center gap-3 cursor-pointer w-fit">
                    <div className="relative inline-flex items-center">
                      <input
                        type="checkbox"
                        checked={hideBots}
                        onChange={() => setHideBots(!hideBots)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal"></div>
                    </div>
                    <span className="text-sm font-medium text-gray-700">Hide Bots</span>
                  </label>
                </div>

                <button
                  onClick={simulateClick}
                  className="px-4 py-2 bg-teal hover:bg-teal/90 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                  Simulate Click (Demo)
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th
                      onClick={() => handleSort('timestamp')}
                      className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        Date/Time
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                          strokeLinecap="round" strokeLinejoin="round" 
                          className={`w-4 h-4 transition-transform ${sortField === 'timestamp' && !sortAsc ? 'rotate-180' : ''}`}>
                          <path d="M12 5v14M19 12l-7 7-7-7"/>
                        </svg>
                      </div>
                    </th>
                    <th
                      onClick={() => handleSort('ip')}
                      className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        IP/Provider
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                          strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                          <path d="M12 5v14M5 12h14"/>
                        </svg>
                      </div>
                    </th>
                    <th
                      onClick={() => handleSort('country')}
                      className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        Country
                        <button className="w-4 h-4 rounded-full bg-gray-400 text-white text-[10px] flex items-center justify-center">
                          ?
                        </button>
                      </div>
                    </th>
                    <th
                      onClick={() => handleSort('userAgent')}
                      className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        User Agent
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                          strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                          <path d="M12 5v14M5 12h14"/>
                        </svg>
                      </div>
                    </th>
                    <th
                      onClick={() => handleSort('referrer')}
                      className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        Referring URL
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                          strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                          <path d="M12 5v14M5 12h14"/>
                        </svg>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      More
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {displayedClicks.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                        <div className="flex flex-col items-center gap-3">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                            strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 text-gray-300">
                            <circle cx="11" cy="11" r="8"/>
                            <path d="m21 21-4.35-4.35"/>
                          </svg>
                          <p className="text-base">No activity has been logged yet. Share the link to start tracking.</p>
                          <button
                            onClick={simulateClick}
                            className="mt-2 px-4 py-2 bg-teal text-white rounded-lg text-sm font-medium hover:bg-teal/90 transition-colors"
                          >
                            Simulate a Click (Demo)
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    displayedClicks.map((click) => (
                      <tr key={click.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {click.timestamp}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          <div className="font-mono text-xs text-teal mb-1">{click.ip}</div>
                          <div className="text-gray-600">{click.provider}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          <div className="flex items-center gap-2">
                            {click.country}
                            {click.isBot && (
                              <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded font-medium">
                                BOT
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {click.userAgent}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700 max-w-xs truncate">
                          {click.referrer}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button className="text-teal hover:text-teal-lt font-medium">
                            Details →
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}
