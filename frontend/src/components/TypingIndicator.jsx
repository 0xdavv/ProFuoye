// Animated three-dot typing indicator shown while waiting for a reply
export default function TypingIndicator({ visible = false }) {
  if (!visible) return null

  return (
    <div className="flex items-center gap-3.5">
      <div className="w-8 h-8 rounded-lg bg-light-primary-tint border border-light-outline-variant/80 flex items-center justify-center shrink-0">
        <span
          className="material-symbols-outlined text-[17px] text-light-primary"
          style={{ fontVariationSettings: "'FILL' 1" }}
          aria-hidden="true"
        >
          school
        </span>
      </div>
      <div
        className="flex items-center gap-1.5 py-2"
        aria-label="ProFuoye is typing"
      >
        <span className="w-2 h-2 rounded-full bg-light-primary typing-dot-1" />
        <span className="w-2 h-2 rounded-full bg-light-primary typing-dot-2" />
        <span className="w-2 h-2 rounded-full bg-light-primary typing-dot-3" />
      </div>
    </div>
  )
}
