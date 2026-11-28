import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble.jsx'
import TypingIndicator from './TypingIndicator.jsx'

// Scrollable centered chat message stream with auto-scroll
export default function MessageList({ messages = [], loading = false }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  return (
    <div
      role="log"
      aria-live="polite"
      aria-label="Chat messages"
      className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-4 sm:px-6 pt-14 pb-4"
    >
      <div className="max-w-3xl mx-auto w-full flex flex-col gap-6">
        {messages.map((message, index) => (
          <MessageBubble key={`${message.role}-${index}`} message={message} />
        ))}

        <TypingIndicator visible={loading} />
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
