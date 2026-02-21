import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// ── Shared field wrapper ──────────────────────────────────────────────────────
function Field({ label, error, children }) {
  return (
    <div className="mb-4">
      <label className="block font-syne font-bold text-[.75rem] tracking-[.8px] uppercase text-muted mb-2">
        {label}
      </label>
      {children}
      {error && <p className="text-[.78rem] text-red-500 mt-1.5">{error}</p>}
    </div>
  )
}

// ── Icon wrapped input ────────────────────────────────────────────────────────
function IconInput({ icon, registration, type = 'text', placeholder }) {
  return (
    <div className="relative">
      <input
        type={type}
        placeholder={placeholder}
        {...registration}
        className="w-full h-[50px] border-2 border-teal/18 rounded-[11px] pl-[42px] pr-4 font-dm text-[.95rem] text-ink bg-white outline-none focus:border-teal focus:shadow-[0_0_0_4px_rgba(26,140,130,.1)] transition-all placeholder:text-[#b8cdd3]"
      />
      <span className="field-icon">{icon}</span>
    </div>
  )
}

// ── Email icon ────────────────────────────────────────────────────────────────
const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className="w-[17px] h-[17px]">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
)

const LockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className="w-[17px] h-[17px]">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
)

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className="w-[17px] h-[17px]">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
)

// ── Login tab ─────────────────────────────────────────────────────────────────
function LoginPanel() {
  const { loginSuccess } = useAuth()
  const navigate = useNavigate()

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm()

  function onSubmit({ email, password }) {
    // Demo credential check
    if (email === 'demo@traxalon.io' && password === 'demo123') {
      loginSuccess({ name: 'John Demo', initials: 'JD', credits: 250 })
      navigate('/')
      return
    }
    // Any valid email + min 6 char password succeeds
    if (email && password.length >= 6) {
      const initials = email.slice(0, 2).toUpperCase()
      const name = email.split('@')[0]
      loginSuccess({ name, initials, credits: 250 })
      navigate('/')
      return
    }
    setError('root', { message: 'Invalid email or password. Please try again.' })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className="font-syne font-extrabold text-[1.45rem] text-ink tracking-[-0.5px] mb-1.5 text-center">
        Welcome back
      </h2>
      <p className="text-[.88rem] text-muted text-center mb-7 leading-relaxed">
        Sign in to your Traxalon account to continue tracking.
      </p>

      {errors.root && (
        <div className="bg-red-50 border-[1.5px] border-red-200 rounded-[10px] px-3.5 py-3 text-[.85rem] text-red-600 mb-4">
          {errors.root.message}
        </div>
      )}

      <Field label="Email Address" error={errors.email?.message}>
        <IconInput
          icon={<EmailIcon />}
          type="email"
          placeholder="you@example.com"
          registration={register('email', {
            required: 'Email is required',
            pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email' },
          })}
        />
      </Field>

      <Field label="Password" error={errors.password?.message}>
        <IconInput
          icon={<LockIcon />}
          type="password"
          placeholder="Enter your password"
          registration={register('password', {
            required: 'Password is required',
            minLength: { value: 6, message: 'At least 6 characters' },
          })}
        />
      </Field>

      <div className="text-right -mt-2 mb-5">
        <span className="text-[.82rem] text-teal cursor-pointer hover:underline">
          Forgot password?
        </span>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-[52px] bg-gradient-to-br from-teal to-teal-lt text-white border-none rounded-xl font-syne font-bold text-[.95rem] cursor-pointer flex items-center justify-center gap-2 shadow-teal-md hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-60"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
          strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
          <polyline points="10 17 15 12 10 7"/>
          <line x1="15" y1="12" x2="3" y2="12"/>
        </svg>
        {isSubmitting ? 'Signing in…' : 'Sign In to Traxalon'}
      </button>

      <div className="bg-ice border border-dashed border-teal rounded-[10px] px-3.5 py-2.5 text-[.8rem] text-muted text-center mt-5">
        🔑 Demo: <strong className="text-teal">demo@traxalon.io</strong> / <strong className="text-teal">demo123</strong>
      </div>
    </form>
  )
}

// ── Register tab ──────────────────────────────────────────────────────────────
function RegisterPanel() {
  const { loginSuccess } = useAuth()
  const navigate = useNavigate()

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  function onSubmit({ firstName, lastName, email }) {
    const initials = (firstName[0] + lastName[0]).toUpperCase()
    loginSuccess({ name: `${firstName} ${lastName}`, initials, credits: 1 })
    navigate('/')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className="font-syne font-extrabold text-[1.45rem] text-ink tracking-[-0.5px] mb-1.5 text-center">
        Create your account
      </h2>
      <p className="text-[.88rem] text-muted text-center mb-7 leading-relaxed">
        Start tracking links in minutes. No credit card required.
      </p>

      {/* First / Last name row */}
      <div className="grid grid-cols-2 gap-3.5">
        <Field label="First Name" error={errors.firstName?.message}>
          <IconInput
            icon={<UserIcon />}
            placeholder="Alex"
            registration={register('firstName', { required: 'Required' })}
          />
        </Field>
        <Field label="Last Name" error={errors.lastName?.message}>
          <IconInput
            icon={<UserIcon />}
            placeholder="Kovacs"
            registration={register('lastName', { required: 'Required' })}
          />
        </Field>
      </div>

      <Field label="Email Address" error={errors.email?.message}>
        <IconInput
          icon={<EmailIcon />}
          type="email"
          placeholder="you@example.com"
          registration={register('email', {
            required: 'Email is required',
            pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email' },
          })}
        />
      </Field>

      <Field label="Password" error={errors.password?.message}>
        <IconInput
          icon={<LockIcon />}
          type="password"
          placeholder="At least 8 characters"
          registration={register('password', {
            required: 'Password is required',
            minLength: { value: 8, message: 'At least 8 characters required' },
          })}
        />
      </Field>

      {/* Terms checkbox */}
      <div className="flex items-start gap-2.5 mb-5">
        <input
          type="checkbox"
          id="terms"
          {...register('terms', { required: 'You must accept the terms' })}
          className="w-[17px] h-[17px] mt-0.5 flex-shrink-0 accent-teal cursor-pointer"
        />
        <label htmlFor="terms" className="text-[.82rem] text-muted leading-[1.5] cursor-pointer">
          I agree to the <span className="text-teal hover:underline cursor-pointer">Terms of Service</span>{' '}
          and <span className="text-teal hover:underline cursor-pointer">Privacy Policy</span>.
          I understand Traxalon must be used responsibly.
        </label>
      </div>
      {errors.terms && (
        <p className="text-[.78rem] text-red-500 -mt-3 mb-4">{errors.terms.message}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-[52px] bg-gradient-to-br from-teal to-teal-lt text-white border-none rounded-xl font-syne font-bold text-[.95rem] cursor-pointer flex items-center justify-center gap-2 shadow-teal-md hover:brightness-110 hover:-translate-y-0.5 transition-all disabled:opacity-60"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
          strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="8.5" cy="7" r="4"/>
          <line x1="20" y1="8" x2="20" y2="14"/>
          <line x1="23" y1="11" x2="17" y2="11"/>
        </svg>
        {isSubmitting ? 'Creating account…' : 'Create Free Account'}
      </button>

      <div className="bg-ice border border-dashed border-teal rounded-[10px] px-3.5 py-2.5 text-[.8rem] text-muted text-center mt-4">
        🎁 New accounts start with <strong className="text-teal">1 free credit</strong>
      </div>
    </form>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Login() {
  const [activeTab, setActiveTab] = useState('login')

  return (
    <div className="min-h-[calc(100vh-70px)] bg-ink flex items-center justify-center p-12 relative overflow-hidden hero-grid">
      {/* Glow orb */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(26,140,130,.2)_0%,transparent_70%)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="bg-white rounded-[24px] w-full max-w-[460px] relative z-10 overflow-hidden shadow-auth animate-slide-in">

        {/* Tabs */}
        <div className="grid grid-cols-2 bg-ice border-b border-teal/18">
          {[
            { id: 'login',    label: 'Sign In' },
            { id: 'register', label: 'Create Account' },
          ].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={[
                'py-4 text-center font-syne font-bold text-[.88rem] cursor-pointer transition-all border-none bg-transparent tracking-[.3px]',
                activeTab === id
                  ? 'text-teal bg-white shadow-[inset_0_-2px_0_#1a8c82]'
                  : 'text-muted hover:text-ink',
              ].join(' ')}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-9">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2.5 mb-7">
            <div className="w-10 h-10 bg-gradient-to-br from-teal to-teal-lt rounded-[11px] grid place-items-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px]">
                <circle cx="12" cy="12" r="3"/>
                <path d="M6.3 6.3a8 8 0 0 0 0 11.4"/>
                <path d="M17.7 6.3a8 8 0 0 1 0 11.4"/>
                <path d="M3.5 3.5a13 13 0 0 0 0 17"/>
                <path d="M20.5 3.5a13 13 0 0 1 0 17"/>
              </svg>
            </div>
            <span className="font-syne font-extrabold text-[1.35rem] text-ink tracking-[-0.5px]">
              Track<span className="text-teal">Pulse</span>
            </span>
          </div>

          {activeTab === 'login' ? <LoginPanel /> : <RegisterPanel />}
        </div>
      </div>
    </div>
  )
}
