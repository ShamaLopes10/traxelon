import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useAuth } from '../context/AuthContext.jsx'

const PLANS = [
  { credits: 500,  price: '$4.99',  bonus: 0,     label: '500' },
  { credits: 1500, price: '$9.99',  bonus: 300,   label: '1,500', popular: true },
  { credits: 5000, price: '$24.99', bonus: 1000,  label: '5,000' },
]

export default function CreditsModal() {
  const { creditsModalOpen, closeCreditsModal, userCredits, addCredits } = useAuth()
  const [selectedIdx, setSelectedIdx] = useState(1) // popular pre-selected

  if (!creditsModalOpen) return null

  function handlePurchase() {
    const plan = PLANS[selectedIdx]
    addCredits(plan.credits + plan.bonus)
    closeCreditsModal()
  }

  const usedCredits = Math.min(105, userCredits)
  const usagePct    = userCredits > 0 ? Math.round((usedCredits / userCredits) * 100) : 0

  return createPortal(
    <div
      className="fixed inset-0 bg-ink/70 z-[500] flex items-center justify-center p-5 backdrop-blur-sm animate-fade-in"
      onClick={e => e.target === e.currentTarget && closeCreditsModal()}
    >
      <div className="bg-white rounded-[22px] w-full max-w-[520px] shadow-modal animate-modal-in overflow-hidden">

        {/* Header */}
        <div className="bg-ink p-7 flex items-center justify-between relative overflow-hidden modal-grid">
          <div className="relative z-10">
            <h3 className="font-syne font-extrabold text-[1.2rem] text-white mb-1">Your Credits</h3>
            <p className="text-[.85rem] text-white/50">Manage and top up your Traxalon credits</p>
          </div>
          <button
            onClick={closeCreditsModal}
            className="relative z-10 w-8 h-8 rounded-full bg-white/10 border-none cursor-pointer grid place-items-center hover:bg-white/20 transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-7">

          {/* Balance row */}
          <div className="flex items-center justify-between bg-ice rounded-[14px] p-5 mb-6 border-[1.5px] border-teal/18">
            <div>
              <p className="text-[.8rem] font-medium text-muted uppercase tracking-[.5px] mb-1">Available Credits</p>
              <p className="font-syne font-extrabold text-[2rem] text-ink tracking-[-1px]">
                {userCredits.toLocaleString()}
                <span className="text-base text-muted font-normal ml-1">credits</span>
              </p>
            </div>
            <span className="bg-gradient-to-br from-[#f4a261] to-[#e76f51] text-white rounded-full px-3.5 py-1.5 font-syne font-bold text-[.8rem]">
              Free Plan
            </span>
          </div>

          {/* Usage */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2.5">
              <span className="font-syne font-bold text-[.82rem] text-ink">Monthly Usage</span>
              <span className="text-[.82rem] text-muted">{usedCredits} / {userCredits} used</span>
            </div>
            <div className="h-2 bg-ice rounded-full overflow-hidden border border-teal/18">
              <div
                className="h-full bg-gradient-to-r from-teal to-teal-lt rounded-full usage-fill"
                style={{ width: `${usagePct}%` }}
              />
            </div>
          </div>

          {/* Plan tiles */}
          <p className="font-syne font-bold text-[.82rem] text-ink mb-3.5">Top Up Credits</p>
          <div className="grid grid-cols-3 gap-3 mb-5">
            {PLANS.map((plan, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedIdx(idx)}
                className={[
                  'relative border-2 rounded-[13px] p-4 text-center cursor-pointer transition-all bg-transparent',
                  selectedIdx === idx
                    ? 'border-teal bg-ice shadow-[0_0_0_3px_rgba(26,140,130,.1)]'
                    : 'border-teal/18 hover:border-teal hover:bg-ice',
                ].join(' ')}
              >
                {plan.popular && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-teal text-white font-syne font-bold text-[.65rem] px-2.5 py-0.5 rounded-full tracking-[.5px] whitespace-nowrap">
                    POPULAR
                  </span>
                )}
                <p className="font-syne font-extrabold text-[1.2rem] text-teal">{plan.label}</p>
                <p className="text-[.78rem] text-muted mt-0.5">{plan.price}</p>
                {plan.bonus > 0 && (
                  <p className="text-[.7rem] text-[#e76f51] font-semibold mt-0.5">+{plan.bonus.toLocaleString()} bonus</p>
                )}
              </button>
            ))}
          </div>

          {/* Purchase button */}
          <button
            onClick={handlePurchase}
            className="w-full h-[50px] bg-gradient-to-br from-teal to-teal-lt text-white border-none rounded-xl font-syne font-bold text-[.92rem] cursor-pointer flex items-center justify-center gap-2 shadow-teal-md hover:brightness-110 hover:-translate-y-px transition-all"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
              strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
              <line x1="1" y1="10" x2="23" y2="10"/>
            </svg>
            Purchase Credits
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
