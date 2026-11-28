const SUGGESTIONS = [
  {
    icon: 'school',
    title: 'I just got admitted',
    subtitle: 'What are my very first steps at FUOYE?',
  },
  {
    icon: 'description',
    title: 'What documents do I need?',
    subtitle: 'Full list of files for fresher clearance',
  },
  {
    icon: 'fact_check',
    title: 'How does clearance work?',
    subtitle: 'Portal upload and physical screening guide',
  },
  {
    icon: 'payments',
    title: 'Acceptance & school fees',
    subtitle: 'Where and how to complete payments safely',
  },
]

// Clean AI-chat empty state shown before the user sends a message
export default function WelcomeScreen({ onSelect, disabled = false }) {
  return (
    <div className="flex-1 min-h-0 overflow-y-auto flex flex-col items-center justify-center px-gutter-md py-gutter-xl">
      <div className="w-full max-w-2xl flex flex-col items-center text-center gap-6">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-light-primary flex items-center justify-center shadow-sm">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3L3 7.5L12 12L21 7.5L12 3Z" fill="#FFFFFF" />
              <path
                d="M6 10.5V15.5C6 17.7 8.7 19.5 12 19.5C15.3 19.5 18 17.7 18 15.5V10.5L12 13.5L6 10.5Z"
                fill="#CAE7D0"
              />
            </svg>
          </div>
          <h1 className="font-headline text-headline-md sm:text-display-sm text-light-on-surface tracking-tight">
            How can I help with FUOYE?
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Ask anything about admission clearance, required documents, portal steps, or registration.
          </p>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
          {SUGGESTIONS.map((item) => (
            <button
              key={item.title}
              type="button"
              disabled={disabled}
              onClick={() => onSelect?.(item.title)}
              className="group flex items-start gap-3 p-3.5 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/70 hover:border-light-primary/40 hover:bg-light-primary-tint/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none transition-colors transition-transform duration-state-change"
            >
              <span
                className="material-symbols-outlined text-[20px] text-light-primary mt-0.5 shrink-0"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="min-w-0">
                <span className="block font-label text-label-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                  {item.title}
                </span>
                <span className="block font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  {item.subtitle}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
