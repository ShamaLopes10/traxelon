import HeroBadge from '../components/HeroBadge.jsx'
import Footer from '../components/Footer.jsx'

const TEAM = [
  { initials: 'AK', name: 'Alex Kovacs',  role: 'CEO & Co-Founder',  bio: 'Former penetration tester. 12 years in network security. Built Traxalon to solve his own red-team workflow gaps.', gradient: 'from-teal to-teal-lt' },
  { initials: 'SM', name: 'Sara Mehta',   role: 'CTO & Co-Founder',  bio: 'Distributed systems engineer. Obsessed with sub-10ms latency. Designed our real-time logging pipeline from scratch.', gradient: 'from-[#2d6a9f] to-[#3d8ecf]' },
  { initials: 'JL', name: 'Jordan Lee',   role: 'Head of Product',   bio: 'Spent 8 years at analytics startups. Believes dashboards should answer questions, not create new ones.', gradient: 'from-[#7c3aed] to-[#a855f7]' },
  { initials: 'RP', name: 'Riya Patel',   role: 'Head of Security',  bio: 'Ex-CISA researcher. Ensures Traxalon itself stays hardened while helping users do the same for their campaigns.', gradient: 'from-[#d4621e] to-[#f4a261]' },
]

const VALUES = [
  { num: '01', title: 'Speed First',           desc: 'Every log event must arrive in under 20ms. We treat latency as a bug, not a feature trade-off.' },
  { num: '02', title: 'Radical Transparency',  desc: 'No hidden rate limits. No surprise charges. Our pricing page says what it means and means what it says.' },
  { num: '03', title: 'Responsible Use',        desc: 'Powerful tools require responsible handling. Our ToS is clear and we enforce it actively.' },
]

const CODE_LINES = [
  [{ dim: '01' }, { teal: 'event' }, { white: '.' }, { orange: 'ip' },      { white: ' = "203.0.113.42"' }],
  [{ dim: '02' }, { teal: 'event' }, { white: '.' }, { orange: 'country' }, { white: ' = "Germany"' }],
  [{ dim: '03' }, { teal: 'event' }, { white: '.' }, { orange: 'city' },    { white: ' = "Berlin"' }],
  [{ dim: '04' }, { teal: 'event' }, { white: '.' }, { orange: 'isp' },     { white: ' = "Deutsche Telekom"' }],
  [{ dim: '05' }, { teal: 'event' }, { white: '.' }, { orange: 'os' },      { white: ' = "Windows 11"' }],
  [{ dim: '06' }, { teal: 'event' }, { white: '.' }, { orange: 'browser' }, { white: ' = "Chrome 124"' }],
  [{ dim: '07' }, { teal: 'event' }, { white: '.' }, { orange: 'device' },  { white: ' = "Desktop"' }],
  [{ dim: '08' }, { green: '// ✓ Logged in 12ms' }],
]

function CodeLine({ parts }) {
  return (
    <div className="font-mono text-[.82rem] py-1.5 flex gap-3">
      {parts.map((part, i) => {
        const [type, val] = Object.entries(part)[0]
        const colorMap = {
          dim:    'text-white/30',
          teal:   'text-teal-lt',
          white:  'text-white/85',
          orange: 'text-[#f4a261]',
          green:  'text-[#52c47a]',
        }
        return <span key={i} className={colorMap[type]}>{val}</span>
      })}
    </div>
  )
}

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink py-16 px-12 text-center relative overflow-hidden hero-grid hero-orb">
        <HeroBadge>Our story · Our mission</HeroBadge>
        <h1 className="font-syne font-extrabold text-[clamp(2rem,5vw,3.4rem)] text-white leading-[1.12] tracking-[-1px] max-w-[740px] mx-auto mb-5 relative z-10">
          Built by Developers,<br />
          <em className="not-italic text-teal-lt">for Developers &amp; Security Teams</em>
        </h1>
        <p className="text-[1.05rem] font-light text-white/60 max-w-[540px] mx-auto leading-[1.7] relative z-10">
          Traxalon was born from a simple frustration: existing tracking tools were clunky, opaque, or outrageously expensive. We built something better.
        </p>
      </section>

      {/* Mission */}
      <div className="max-w-[1100px] mx-auto py-20 px-12 grid grid-cols-2 gap-20 items-center max-md:grid-cols-1 max-md:gap-10">
        <div>
          <p className="font-syne font-bold text-[.78rem] tracking-[1.2px] uppercase text-teal mb-2.5">Our Mission</p>
          <h2 className="font-syne font-extrabold text-[clamp(1.6rem,3vw,2.4rem)] text-ink tracking-[-0.5px] mb-4">
            Visibility into<br />every link click
          </h2>
          <p className="text-[.97rem] text-muted leading-[1.7] mb-5">
            We believe every link you share should come with full intelligence. Who clicked it, from where, on what device — all surfaced instantly in a dashboard built for speed and clarity.
          </p>
          <p className="text-[.97rem] text-muted leading-[1.7]">
            From solo developers running phishing simulations to enterprise red teams monitoring lateral movement, TrackPulse gives you ground truth on link engagement without compromise.
          </p>
        </div>

        {/* Code visual */}
        <div className="relative">
          <div className="bg-ink rounded-[20px] p-9 border border-teal/30 shadow-[0_24px_48px_rgba(0,0,0,.18)]">
            {CODE_LINES.map((parts, i) => <CodeLine key={i} parts={parts} />)}
          </div>
          <div className="absolute -top-4 -right-4 bg-gradient-to-br from-teal to-teal-lt rounded-xl px-4 py-3 text-white font-syne font-bold text-[.78rem] tracking-[.5px] shadow-[0_8px_24px_rgba(26,140,130,.35)]">
            <strong className="block text-[1.4rem] tracking-[-1px]">12ms</strong>
            avg. log time
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="bg-ice py-20 px-12">
        <div className="max-w-[1100px] mx-auto">
          <p className="font-syne font-bold text-[.78rem] tracking-[1.2px] uppercase text-teal mb-2.5">The Team</p>
          <h2 className="font-syne font-extrabold text-[clamp(1.6rem,3vw,2.4rem)] text-ink tracking-[-0.5px]">
            People behind the platform
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6 mt-12">
            {TEAM.map(({ initials, name, role, bio, gradient }) => (
              <div
                key={name}
                className="bg-white rounded-2xl py-8 px-6 text-center border-[1.5px] border-teal/18 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(26,140,130,.12)] transition-all"
              >
                <div className={`w-[72px] h-[72px] rounded-full mx-auto mb-4 grid place-items-center font-syne font-extrabold text-[1.4rem] text-white bg-gradient-to-br ${gradient}`}>
                  {initials}
                </div>
                <h4 className="font-syne font-bold text-[.98rem] text-ink mb-1">{name}</h4>
                <p className="text-[.82rem] text-teal font-medium mb-3">{role}</p>
                <p className="text-[.82rem] text-muted leading-[1.6]">{bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="max-w-[1100px] mx-auto py-20 px-12">
        <p className="font-syne font-bold text-[.78rem] tracking-[1.2px] uppercase text-teal mb-2.5">Our Values</p>
        <h2 className="font-syne font-extrabold text-[clamp(1.6rem,3vw,2.4rem)] text-ink tracking-[-0.5px]">
          What we stand for
        </h2>
        <div className="grid grid-cols-3 gap-7 mt-12 max-md:grid-cols-1">
          {VALUES.map(({ num, title, desc }) => (
            <div key={num} className="py-7 px-7 border-l-[3px] border-teal bg-ice rounded-r-xl">
              <p className="font-syne font-extrabold text-[2rem] text-teal opacity-30 leading-none mb-2.5">{num}</p>
              <h4 className="font-syne font-bold text-[.98rem] text-ink mb-2">{title}</h4>
              <p className="text-[.85rem] text-muted leading-[1.65]">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  )
}
