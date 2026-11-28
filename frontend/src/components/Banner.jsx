// Status banner supporting "error" (with Retry + Close) and "success" (all done) variants
export default function Banner({ variant, message, onRetry, onDismiss }) {
  if (variant === 'success') {
    return (
      <div
        role="region"
        aria-label="Completion celebration banner"
        className="flex items-center gap-gutter-md px-gutter-md py-gutter-md rounded-lg bg-success-container text-on-success-container border border-success/20"
      >
        <span
          className="material-symbols-outlined text-[24px] text-success shrink-0"
          style={{ fontVariationSettings: "'FILL' 1" }}
          aria-hidden="true"
        >
          celebration
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-headline text-title-md">You are ready for registration!</p>
          <p className="font-body text-body-sm">
            {message ||
              'All 12 FUOYE fresher onboarding documents and registration steps are complete.'}
          </p>
        </div>
      </div>
    )
  }

  if (variant === 'error') {
    return (
      <div
        role="alert"
        aria-label="Error banner"
        className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg bg-light-error-container text-light-on-error-container border border-light-error/20"
      >
        <div className="flex items-center gap-gutter-sm min-w-0">
          <span
            className="material-symbols-outlined text-[20px] text-light-error shrink-0"
            aria-hidden="true"
          >
            error
          </span>
          <p className="font-body text-body-sm font-medium">{message}</p>
        </div>
        <div className="flex items-center gap-gutter-xs shrink-0">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-error-container hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-label-md">Retry</span>
            </button>
          )}
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss error"
              className="w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-error-container hover:bg-light-error/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          )}
        </div>
      </div>
    )
  }

  return null
}
