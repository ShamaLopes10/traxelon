import { useState } from 'react'
import { useForm } from 'react-hook-form'
import HeroBadge from '../components/HeroBadge.jsx'
import Footer from '../components/Footer.jsx'

const CONTACT_METHODS = [
  {
    label: 'Email',
    value: 'hello@traxalon.io',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-teal">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    label: 'Live Chat',
    value: 'Available in your dashboard · Mon–Fri',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-teal">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
  },
  {
    label: 'Documentation',
    value: 'docs.traxalon.io',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-teal">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
  },
  {
    label: 'Enterprise Sales',
    value: 'sales@traxalon.io',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-teal">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
]

const FAQS = [
  { q: 'Is Traxalon legal to use?',       a: 'Traxalon is a legal tool when used in accordance with our Terms of Service. Lawful use cases include penetration testing, phishing awareness campaigns, link analytics, and marketing. Users are responsible for complying with local privacy laws such as GDPR and CCPA.' },
  { q: 'How do I get API access?',           a: 'API access is available on all paid plans. Once you subscribe, navigate to Settings → API Keys in your dashboard to generate a key. Full documentation is available at docs.traxalon.io/api.' },
  { q: 'Do you offer enterprise pricing?',   a: 'Yes. Enterprise plans include volume discounts, dedicated infrastructure, SSO, audit logs, and a dedicated account manager. Contact sales@traxalon.io or fill in the form above selecting "Enterprise / Sales" as your topic.' },
  { q: 'How long is click data retained?',   a: 'Free accounts retain logs for 7 days. Pro accounts retain data for 90 days. Enterprise accounts can configure custom retention periods of up to 2 years with optional cold-storage archiving.' },
  { q: "What's your average response time?", a: 'Our support team typically responds within 4 business hours for Pro and Enterprise customers and within 24 hours for free-tier inquiries. Live chat in-dashboard is the fastest route for urgent issues.' },
]

// ── FAQ Item ──────────────────────────────────────────────────────────────────
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-teal/18 overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex justify-between items-center py-5 cursor-pointer bg-transparent border-none text-left gap-4"
      >
        <span className="font-syne font-bold text-[.97rem] text-ink">{q}</span>
        <span className={`w-7 h-7 rounded-full grid place-items-center flex-shrink-0 transition-all ${open ? 'bg-teal rotate-180' : 'bg-ice'}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke={open ? 'white' : '#1a8c82'}
            strokeWidth="2.5" className="w-3.5 h-3.5">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </span>
      </button>
      <div className={`faq-answer ${open ? 'open' : ''}`}>
        <p className="pb-5 text-[.9rem] text-muted leading-[1.7]">{a}</p>
      </div>
    </div>
  )
}

// ── Contact Form ──────────────────────────────────────────────────────────────
function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()

  if (submitted) {
    return (
      <div className="text-center py-10 px-5">
        <div className="w-16 h-16 bg-gradient-to-br from-teal to-teal-lt rounded-full grid place-items-center mx-auto mb-5">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h3 className="font-syne font-extrabold text-[1.3rem] text-ink mb-2">Message sent!</h3>
        <p className="text-[.93rem] text-muted leading-[1.6]">
          Thanks for reaching out. We'll get back to you at your email within one business day.
        </p>
      </div>
    )
  }

  return (
    <>
      <h3 className="font-syne font-extrabold text-[1.25rem] text-ink mb-1.5">Send us a message</h3>
      <p className="text-[.88rem] text-muted mb-8 leading-[1.6]">
        Fill in the details below and we'll get back to you within 24 hours.
      </p>

      <form onSubmit={handleSubmit(() => setSubmitted(true))} noValidate>
        <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
          <div className="flex flex-col gap-1.5 mb-5">
            <label className="font-syne font-bold text-[.78rem] tracking-[.7px] uppercase text-muted">First Name</label>
            <input {...register('firstName', { required: true })} placeholder="Alex"
              className={`w-full p-3.5 border-2 rounded-[10px] font-dm text-[.93rem] text-ink outline-none focus:border-teal focus:shadow-[0_0_0_4px_rgba(26,140,130,.1)] transition-all placeholder:text-[#aabec4] ${errors.firstName ? 'border-red-300' : 'border-teal/18'}`} />
          </div>
          <div className="flex flex-col gap-1.5 mb-5">
            <label className="font-syne font-bold text-[.78rem] tracking-[.7px] uppercase text-muted">Last Name</label>
            <input {...register('lastName', { required: true })} placeholder="Kovacs"
              className={`w-full p-3.5 border-2 rounded-[10px] font-dm text-[.93rem] text-ink outline-none focus:border-teal focus:shadow-[0_0_0_4px_rgba(26,140,130,.1)] transition-all placeholder:text-[#aabec4] ${errors.lastName ? 'border-red-300' : 'border-teal/18'}`} />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 mb-5">
          <label className="font-syne font-bold text-[.78rem] tracking-[.7px] uppercase text-muted">Email Address</label>
          <input {...register('email', { required: true, pattern: /\S+@\S+\.\S+/ })} type="email" placeholder="alex@company.com"
            className={`w-full p-3.5 border-2 rounded-[10px] font-dm text-[.93rem] text-ink outline-none focus:border-teal focus:shadow-[0_0_0_4px_rgba(26,140,130,.1)] transition-all placeholder:text-[#aabec4] ${errors.email ? 'border-red-300' : 'border-teal/18'}`} />
        </div>

        <div className="flex flex-col gap-1.5 mb-5">
          <label className="font-syne font-bold text-[.78rem] tracking-[.7px] uppercase text-muted">Topic</label>
          <select {...register('topic', { required: true })}
            className="custom-select w-full p-3.5 border-2 border-teal/18 rounded-[10px] font-dm text-[.93rem] text-ink outline-none focus:border-teal focus:shadow-[0_0_0_4px_rgba(26,140,130,.1)] transition-all cursor-pointer bg-white">
            <option value="" disabled>Select a topic…</option>
            <option>General Question</option>
            <option>API &amp; Integration</option>
            <option>Enterprise / Sales</option>
            <option>Bug Report</option>
            <option>Billing</option>
            <option>Partnership</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5 mb-5">
          <label className="font-syne font-bold text-[.78rem] tracking-[.7px] uppercase text-muted">Message</label>
          <textarea {...register('message', { required: true })} placeholder="Tell us what's on your mind…" rows={5}
            className="w-full p-3.5 border-2 border-teal/18 rounded-[10px] font-dm text-[.93rem] text-ink outline-none focus:border-teal focus:shadow-[0_0_0_4px_rgba(26,140,130,.1)] transition-all placeholder:text-[#aabec4] resize-y leading-[1.6]" />
        </div>

        <button type="submit"
          className="w-full h-[54px] mt-2 bg-gradient-to-br from-teal to-teal-lt text-white border-none rounded-xl font-syne font-bold text-[.92rem] cursor-pointer flex items-center justify-center gap-2 shadow-teal-md hover:brightness-110 hover:-translate-y-0.5 transition-all">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
            strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
          Send Message
        </button>
      </form>
    </>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Contact() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink py-16 px-12 text-center relative overflow-hidden hero-grid hero-orb">
        <HeroBadge>Support · Sales · Partnerships</HeroBadge>
        <h1 className="font-syne font-extrabold text-[clamp(2rem,5vw,3.4rem)] text-white leading-[1.12] tracking-[-1px] max-w-[740px] mx-auto mb-5 relative z-10">
          We're Here —<br /><em className="not-italic text-teal-lt">Let's Talk</em>
        </h1>
        <p className="text-[1.05rem] font-light text-white/60 max-w-[540px] mx-auto leading-[1.7] relative z-10">
          Questions about the API, enterprise pricing, or just want to say hello? Our team responds within one business day.
        </p>
      </section>

      {/* Layout */}
      <div className="max-w-[1100px] mx-auto py-20 px-12 grid grid-cols-[1fr_1.3fr] gap-20 items-start max-md:grid-cols-1 max-md:gap-10">

        {/* Left: info */}
        <div>
          <h2 className="font-syne font-extrabold text-[1.8rem] text-ink tracking-[-0.5px] mb-3.5">Get in touch</h2>
          <p className="text-[.97rem] text-muted leading-[1.7] mb-10">
            Pick the channel that works best for you. For urgent issues, live chat in the dashboard is the fastest route.
          </p>
          <div className="flex flex-col gap-4">
            {CONTACT_METHODS.map(({ label, value, icon }) => (
              <div key={label}
                className="flex items-start gap-4 p-5 border-[1.5px] border-teal/18 rounded-[14px] bg-white hover:border-teal hover:shadow-[0_4px_16px_rgba(26,140,130,.1)] transition-all">
                <div className="w-[42px] h-[42px] bg-ice rounded-[10px] grid place-items-center flex-shrink-0">{icon}</div>
                <div>
                  <p className="font-syne font-bold text-[.8rem] tracking-[.6px] uppercase text-muted mb-0.5">{label}</p>
                  <p className="text-[.93rem] text-ink font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div className="bg-white border-[1.5px] border-teal/18 rounded-[20px] p-10 shadow-[0_8px_32px_rgba(0,0,0,.06)]">
          <ContactForm />
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-ice py-20 px-12">
        <div className="max-w-[780px] mx-auto">
          <p className="font-syne font-bold text-[.78rem] tracking-[1.2px] uppercase text-teal mb-2.5">FAQ</p>
          <h2 className="font-syne font-extrabold text-[clamp(1.6rem,3vw,2.4rem)] text-ink tracking-[-0.5px] mb-12">
            Common questions
          </h2>
          {FAQS.map(({ q, a }) => <FaqItem key={q} q={q} a={a} />)}
        </div>
      </div>

      <Footer />
    </>
  )
}
