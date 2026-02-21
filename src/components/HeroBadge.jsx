export default function HeroBadge({ children }) {
  return (
    <div className="inline-flex items-center gap-1.5 bg-teal/15 border border-teal rounded-full px-4 py-1.5 text-[.78rem] font-medium text-teal-lt tracking-[.6px] uppercase mb-7 relative z-10">
      <span className="w-1.5 h-1.5 bg-teal-lt rounded-full animate-pulse-dot" />
      {children}
    </div>
  )
}
