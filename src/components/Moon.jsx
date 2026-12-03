export default function Moon({ className = 'right-[6%] top-[13%]' }) {
  return (
    <div className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <div className="absolute -inset-7 rounded-full bg-cream/10 blur-2xl" />
      <div className="relative h-14 w-14 rounded-full shadow-[inset_-12px_5px_0_0_#f7f0e4]" />
    </div>
  )
}
