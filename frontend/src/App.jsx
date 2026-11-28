import { useState } from 'react'
import ChatPanel from './components/ChatPanel.jsx'
import Sidebar from './components/Sidebar.jsx'
import { useProfuoye } from './hooks/useProfuoye.js'

export default function App() {
  const {
    conversations,
    activeId,
    messages,
    loading,
    error,
    sendMessage,
    newChat,
    selectConversation,
    deleteConversation,
    dismissError,
    retry,
  } = useProfuoye()

  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  function handleOpenSidebar() {
    if (window.matchMedia('(min-width: 768px)').matches) {
      setSidebarOpen(true)
    } else {
      setMobileSidebarOpen(true)
    }
  }

  return (
    <div className="h-dvh w-full flex bg-light-surface overflow-hidden">
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        isOpen={sidebarOpen}
        mobileOpen={mobileSidebarOpen}
        onToggleDesktop={() => setSidebarOpen((prev) => !prev)}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onNewChat={newChat}
        onSelectConversation={selectConversation}
        onDeleteConversation={deleteConversation}
      />

      <main className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden">
        <ChatPanel
          messages={messages}
          loading={loading}
          error={error}
          sidebarOpen={sidebarOpen}
          onOpenSidebar={handleOpenSidebar}
          onNewChat={newChat}
          onSend={sendMessage}
          onRetry={retry}
          onDismissError={dismissError}
        />
      </main>
    </div>
  )
}
