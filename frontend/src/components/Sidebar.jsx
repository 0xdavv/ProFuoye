import { useEffect } from 'react'

// Collapsible dark-green sidebar with New chat button and conversation history
export default function Sidebar({
  conversations = [],
  activeId = null,
  isOpen = true,
  mobileOpen = false,
  onToggleDesktop,
  onCloseMobile,
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
}) {
  useEffect(() => {
    if (!mobileOpen) return undefined
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onCloseMobile?.()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen, onCloseMobile])

  const sidebarContent = (isMobile) => (
    <div className="flex flex-col h-full w-[268px] bg-[#002916] text-white select-none">
      {/* Top brand + collapse button */}
      <div className="flex items-center justify-between px-3.5 pt-3.5 pb-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[#155E3A] border border-white/15 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3L3 7.5L12 12L21 7.5L12 3Z" fill="#FFFFFF" />
              <path
                d="M6 10.5V15.5C6 17.7 8.7 19.5 12 19.5C15.3 19.5 18 17.7 18 15.5V10.5L12 13.5L6 10.5Z"
                fill="#CAE7D0"
              />
            </svg>
          </div>
          <span className="font-headline text-title-md text-white tracking-tight truncate">
            ProFuoye
          </span>
        </div>

        <button
          type="button"
          onClick={isMobile ? onCloseMobile : onToggleDesktop}
          aria-label="Close sidebar"
          title="Close sidebar"
          className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            {isMobile ? 'close' : 'left_panel_close'}
          </span>
        </button>
      </div>

      {/* New chat button */}
      <div className="px-3 py-2">
        <button
          type="button"
          onClick={() => {
            onNewChat?.()
            if (isMobile) onCloseMobile?.()
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 active:scale-[0.99] transition-colors transition-transform duration-state-change"
        >
          <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
            edit_square
          </span>
          <span>New chat</span>
        </button>
      </div>

      {/* Chat history */}
      <div className="flex-1 min-h-0 flex flex-col px-3 pt-2 pb-3 overflow-hidden">
        <p className="px-2 pb-1.5 font-label text-[11px] uppercase tracking-wider text-white/45">
          Recent chats
        </p>

        {conversations.length === 0 ? (
          <div className="px-2 py-4 font-body text-body-sm text-white/45">
            No conversations yet. Start chatting to save history here.
          </div>
        ) : (
          <ul className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-0.5 pr-0.5">
            {conversations.map((conv) => {
              const isActive = conv.id === activeId
              return (
                <li key={conv.id} className="group relative flex items-center">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectConversation?.(conv.id)
                      if (isMobile) onCloseMobile?.()
                    }}
                    className={`w-full text-left flex items-center gap-2 pl-2.5 pr-8 py-2 rounded-lg font-body text-body-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                      isActive
                        ? 'bg-white/15 text-white font-medium'
                        : 'text-white/75 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-[16px] text-white/50 shrink-0"
                      aria-hidden="true"
                    >
                      chat_bubble_outline
                    </span>
                    <span className="truncate">{conv.title}</span>
                  </button>

                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      onDeleteConversation?.(conv.id)
                    }}
                    aria-label={`Delete ${conv.title}`}
                    title="Delete chat"
                    className="absolute right-1 w-7 h-7 rounded-md inline-flex items-center justify-center text-white/45 hover:text-white hover:bg-white/15 opacity-100 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 transition-opacity duration-state-change"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      delete_outline
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      {/* Subtle footer */}
      <div className="px-4 py-3 border-t border-white/10 font-body text-[12px] text-white/50">
        FUOYE Onboarding Assistant
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop collapsible sidebar */}
      <aside
        aria-label="Chat history"
        className={`hidden md:block shrink-0 h-full overflow-hidden transition-[width] duration-200 ease-out border-r border-light-outline-variant/40 ${
          isOpen ? 'w-[268px]' : 'w-0 border-r-0'
        }`}
      >
        {isOpen && sidebarContent(false)}
      </aside>

      {/* Mobile overlay drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/45 flex md:hidden"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onCloseMobile?.()
            }
          }}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Chat history"
            className="h-full shadow-2xl"
          >
            {sidebarContent(true)}
          </aside>
        </div>
      )}
    </>
  )
}
