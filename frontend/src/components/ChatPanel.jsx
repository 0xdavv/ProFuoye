import Banner from './Banner.jsx'
import Composer from './Composer.jsx'
import MessageList from './MessageList.jsx'
import WelcomeScreen from './WelcomeScreen.jsx'

// Main headerless AI chat canvas with floating sidebar/new-chat controls
export default function ChatPanel({
  messages = [],
  loading = false,
  error = null,
  sidebarOpen = true,
  onOpenSidebar,
  onNewChat,
  onSend,
  onRetry,
  onDismissError,
}) {
  const isEmpty = messages.length === 0

  return (
    <section
      aria-label="ProFuoye chat"
      className="relative flex-1 min-w-0 min-h-0 h-full flex flex-col bg-light-surface overflow-hidden"
    >
      {/* Floating minimal controls (replaces bulky header) */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 z-20 flex items-center justify-between">
        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Open chat history"
            title="Open sidebar"
            className={`w-9 h-9 rounded-xl bg-light-surface-container-lowest/90 backdrop-blur-sm border border-light-outline-variant/60 shadow-sm inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-primary hover:bg-light-primary-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ${
              sidebarOpen ? 'md:hidden' : ''
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {sidebarOpen ? 'menu' : 'left_panel_open'}
            </span>
          </button>
        </div>

        {!isEmpty && (
          <div className="pointer-events-auto md:hidden">
            <button
              type="button"
              onClick={onNewChat}
              aria-label="New chat"
              title="New chat"
              className="w-9 h-9 rounded-xl bg-light-surface-container-lowest/90 backdrop-blur-sm border border-light-outline-variant/60 shadow-sm inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-primary hover:bg-light-primary-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                edit_square
              </span>
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="px-4 sm:px-6 pt-14 md:pt-4 shrink-0">
          <div className="max-w-3xl mx-auto">
            <Banner
              variant="error"
              message={error}
              onRetry={onRetry}
              onDismiss={onDismissError}
            />
          </div>
        </div>
      )}

      {isEmpty ? (
        <WelcomeScreen onSelect={onSend} disabled={loading} />
      ) : (
        <MessageList messages={messages} loading={loading} />
      )}

      {/* Pinned composer */}
      <div className="px-4 sm:px-6 pt-2 pb-[calc(14px+env(safe-area-inset-bottom))] shrink-0 bg-gradient-to-t from-light-surface via-light-surface to-light-surface/80">
        <Composer onSend={onSend} disabled={loading} />
      </div>
    </section>
  )
}
