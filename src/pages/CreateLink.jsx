import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Footer from '../components/Footer.jsx'

// Generate random short code
function generateShortCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase()
}

export default function CreateLink() {
  const navigate = useNavigate()
  const location = useLocation()
  const { isLoggedIn } = useAuth()
  const [url, setUrl] = useState('')
  const [linkData, setLinkData] = useState(null)
  const [smartLogger, setSmartLogger] = useState(false)

  // Check if linkData was passed from Home page (direct creation)
  useEffect(() => {
    if (location.state?.linkData && location.state?.skipForm) {
      setLinkData(location.state.linkData)
    }
  }, [location.state])

  // Redirect if not logged in
  if (!isLoggedIn) {
    navigate('/login')
    return null
  }

  function handleCreateLink(e) {
    e.preventDefault()
    if (!url) return

    const shortCode = generateShortCode()
    const trackingCode = Math.random().toString(36).substring(2, 8).toUpperCase()
    
    // Create mock link data
    const newLink = {
      originalUrl: url.startsWith('http') ? url : `https://${url}`,
      shortCode,
      trackingCode,
      shortUrl: `https://grabify.link/${shortCode}`,
      accessLink: `https://grabify.link/track/${trackingCode}`,
      createdAt: new Date().toISOString(),
      clicks: [], // Will be populated when we navigate to results
    }

    setLinkData(newLink)
  }

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
    // Could add a toast notification here
  }

  function viewResults() {
    if (linkData) {
      // Navigate to results page with link data
      navigate(`/link/${linkData.trackingCode}`, { state: { linkData } })
    }
  }

  return (
    <>
      <div className="min-h-[calc(100vh-70px)] bg-gray-50">
        {/* Header bar - matching screenshot colors */}
        <div className="bg-gradient-to-r from-teal to-teal-lt h-2"></div>
        
        <div className="max-w-5xl mx-auto px-6 py-10">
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

          {!linkData ? (
            // ── CREATE FORM ──
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
              <h1 className="font-syne font-extrabold text-3xl text-ink mb-2">Create Tracking Link</h1>
              <p className="text-muted mb-8">Enter a URL to generate a trackable short link</p>

              <form onSubmit={handleCreateLink}>
                <div className="mb-6">
                  <label className="block font-syne font-bold text-sm tracking-wider uppercase text-muted mb-3">
                    Enter URL to shorten
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={url}
                      onChange={e => setUrl(e.target.value)}
                      placeholder="example.com or https://example.com"
                      className="flex-1 h-14 px-4 border-2 border-gray-200 rounded-xl font-dm text-base text-ink outline-none focus:border-teal focus:shadow-[0_0_0_4px_rgba(26,140,130,.1)] transition-all placeholder:text-gray-400"
                      required
                    />
                    <button
                      type="submit"
                      className="px-8 h-14 bg-gradient-to-br from-teal to-teal-lt text-white border-none rounded-xl font-syne font-bold text-base cursor-pointer hover:brightness-110 hover:-translate-y-0.5 transition-all shadow-teal-md"
                    >
                      Create Link
                    </button>
                  </div>
                </div>
              </form>

              <div className="bg-ice rounded-xl p-4 text-sm text-muted border border-teal/20">
                💡 <strong className="text-ink">Tip:</strong> After creating your link, you'll get a tracking code to monitor all clicks in real-time.
              </div>
            </div>
          ) : (
            // ── LINK INFORMATION (Screenshot 1) ──
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200">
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
                    <button
                      onClick={viewResults}
                      className="px-4 py-2.5 bg-teal hover:bg-teal/90 text-white rounded-lg text-sm font-medium transition-colors"
                    >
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
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); viewResults(); }}
                    className="text-teal hover:text-teal-lt underline font-mono text-sm"
                  >
                    {linkData.accessLink}
                  </a>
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

              {/* View Results Button */}
              <div className="border-t border-gray-200 px-8 py-6">
                <button
                  onClick={viewResults}
                  className="w-full h-14 bg-gradient-to-br from-teal to-teal-lt text-white border-none rounded-xl font-syne font-bold text-lg cursor-pointer hover:brightness-110 hover:-translate-y-0.5 transition-all shadow-teal-md flex items-center justify-center gap-3"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
                    strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                  </svg>
                  View Tracking Results
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  )
}
