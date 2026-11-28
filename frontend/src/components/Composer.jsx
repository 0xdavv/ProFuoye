import { useRef, useState } from 'react'

// Auto-growing AI-chat composer with embedded send button and 16px text to prevent iOS zoom
export default function Composer({ onSend, disabled = false }) {
  const [draft, setDraft] = useState('')
  const textareaRef = useRef(null)

  function resetHeight() {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  function handleChange(event) {
    setDraft(event.target.value)
    const el = event.target
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }

  function submitDraft() {
    const trimmed = draft.trim()
    if (!trimmed || disabled) return
    onSend?.(trimmed)
    setDraft('')
    resetHeight()
  }

  function handleSubmit(event) {
    event.preventDefault()
    submitDraft()
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      submitDraft()
    }
  }

  const canSend = !disabled && draft.trim().length > 0

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <div className="relative flex items-end gap-2 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-[0_2px_16px_rgba(0,69,39,0.06)] px-3.5 py-2.5 focus-within:border-light-primary focus-within:ring-2 focus-within:ring-light-primary/20 transition-colors duration-state-change">
        <label className="flex-1 min-w-0 flex items-center">
          <span className="sr-only">Message ProFuoye</span>
          <textarea
            ref={textareaRef}
            rows={1}
            value={draft}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder="Message ProFuoye..."
            className="w-full resize-none border-0 bg-transparent p-0 font-body text-base leading-6 text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:ring-0 focus:outline-none disabled:opacity-60 max-h-[160px] overflow-y-auto"
          />
        </label>

        <button
          type="submit"
          disabled={!canSend}
          aria-label="Send message"
          className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:scale-[0.96] disabled:bg-light-surface-container-high disabled:text-light-on-surface-variant/50 disabled:pointer-events-none transition-colors transition-transform duration-state-change shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_upward
          </span>
        </button>
      </div>
      <p className="text-center font-body text-[11px] text-light-on-surface-variant/75 mt-2">
        ProFuoye can make mistakes. Always verify dates on the official FUOYE portal.
      </p>
    </form>
  )
}
