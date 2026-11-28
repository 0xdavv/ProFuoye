const STORAGE_KEY = 'profuoye_v2'
const LEGACY_STORAGE_KEY = 'profuoye_v1'

export function createConversationId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `chat_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

export function deriveTitle(messages) {
  const firstUser = messages.find((msg) => msg.role === 'user' && msg.content.trim())
  if (!firstUser) return 'New chat'
  const clean = firstUser.content.trim().replace(/\s+/g, ' ')
  return clean.length > 42 ? `${clean.slice(0, 42)}…` : clean
}

function sanitizeMessages(rawMessages) {
  if (!Array.isArray(rawMessages)) return []
  return rawMessages.filter(
    (msg) =>
      msg &&
      typeof msg === 'object' &&
      (msg.role === 'user' || msg.role === 'assistant') &&
      typeof msg.content === 'string',
  )
}

function sanitizeConversations(rawConversations) {
  if (!Array.isArray(rawConversations)) return []
  return rawConversations
    .filter((conv) => conv && typeof conv === 'object' && typeof conv.id === 'string')
    .map((conv) => {
      const messages = sanitizeMessages(conv.messages)
      return {
        id: conv.id,
        title:
          typeof conv.title === 'string' && conv.title.trim()
            ? conv.title.trim()
            : deriveTitle(messages),
        updatedAt: typeof conv.updatedAt === 'number' ? conv.updatedAt : Date.now(),
        messages,
      }
    })
    .filter((conv) => conv.messages.length > 0)
}

// Load saved { conversations, activeId, completed } from localStorage safely
export function loadSaved() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (!parsed || typeof parsed !== 'object') return null

      const conversations = sanitizeConversations(parsed.conversations)
      const activeId =
        typeof parsed.activeId === 'string' &&
        conversations.some((conv) => conv.id === parsed.activeId)
          ? parsed.activeId
          : null
      const completed = Array.isArray(parsed.completed)
        ? parsed.completed.filter((id) => typeof id === 'string')
        : []

      return { conversations, activeId, completed }
    }

    // Migrate legacy single-chat storage if present
    const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY)
    if (!legacyRaw) return null

    const legacyParsed = JSON.parse(legacyRaw)
    if (!legacyParsed || typeof legacyParsed !== 'object') return null

    const legacyMessages = sanitizeMessages(legacyParsed.messages)
    const completed = Array.isArray(legacyParsed.completed)
      ? legacyParsed.completed.filter((id) => typeof id === 'string')
      : []

    if (legacyMessages.length === 0) {
      return { conversations: [], activeId: null, completed }
    }

    const migratedId = createConversationId()
    return {
      conversations: [
        {
          id: migratedId,
          title: deriveTitle(legacyMessages),
          updatedAt: Date.now(),
          messages: legacyMessages,
        },
      ],
      activeId: migratedId,
      completed,
    }
  } catch {
    return null
  }
}

// Persist { conversations, activeId, completed } to localStorage safely
export function save(data) {
  try {
    const payload = {
      conversations: Array.isArray(data?.conversations) ? data.conversations : [],
      activeId: typeof data?.activeId === 'string' ? data.activeId : null,
      completed: Array.isArray(data?.completed) ? data.completed : [],
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // Ignore storage quota or blocked-storage errors
  }
}
