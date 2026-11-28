import { useCallback, useEffect, useReducer, useRef } from 'react'
import { getChecklist, sendChat } from '../api.js'
import { createConversationId, deriveTitle, loadSaved, save } from '../storage.js'

const CHAT_TIMEOUT_MS = 45000
const NETWORK_ERROR_MESSAGE = 'Cannot reach ProFuoye. Check your internet and try again.'

function createInitialState() {
  const saved = loadSaved()
  return {
    conversations: saved?.conversations || [],
    activeId: saved?.activeId || null,
    completed: saved?.completed || [],
    checklist: [],
    loading: false,
    error: null,
  }
}

function profuoyeReducer(state, action) {
  switch (action.type) {
    case 'CHECKLIST_LOADED': {
      const validIds = new Set(action.items.map((item) => item.id))
      const filteredCompleted = state.completed.filter((id) => validIds.has(id))
      return {
        ...state,
        checklist: action.items,
        completed: filteredCompleted,
      }
    }
    case 'SEND_START': {
      const { conversationId, messages } = action
      const exists = state.conversations.some((conv) => conv.id === conversationId)
      const now = Date.now()
      const nextConversations = exists
        ? state.conversations.map((conv) =>
            conv.id === conversationId
              ? {
                  ...conv,
                  title: conv.title === 'New chat' ? deriveTitle(messages) : conv.title,
                  updatedAt: now,
                  messages,
                }
              : conv,
          )
        : [
            {
              id: conversationId,
              title: deriveTitle(messages),
              updatedAt: now,
              messages,
            },
            ...state.conversations,
          ]

      return {
        ...state,
        conversations: nextConversations,
        activeId: conversationId,
        loading: true,
        error: null,
      }
    }
    case 'SEND_SUCCESS': {
      const { conversationId, reply } = action
      const now = Date.now()
      const nextConversations = state.conversations.map((conv) =>
        conv.id === conversationId
          ? {
              ...conv,
              updatedAt: now,
              messages: [...conv.messages, { role: 'assistant', content: reply }],
            }
          : conv,
      )
      return {
        ...state,
        conversations: nextConversations,
        loading: false,
        error: null,
      }
    }
    case 'SET_ERROR':
      return {
        ...state,
        loading: false,
        error: action.error,
      }
    case 'DISMISS_ERROR':
      return {
        ...state,
        error: null,
      }
    case 'NEW_CHAT':
      return {
        ...state,
        activeId: null,
        loading: false,
        error: null,
      }
    case 'SELECT_CONVERSATION':
      return {
        ...state,
        activeId: action.id,
        loading: false,
        error: null,
      }
    case 'DELETE_CONVERSATION': {
      const remaining = state.conversations.filter((conv) => conv.id !== action.id)
      const nextActiveId =
        state.activeId === action.id ? (remaining[0]?.id ?? null) : state.activeId
      return {
        ...state,
        conversations: remaining,
        activeId: nextActiveId,
        loading: false,
        error: null,
      }
    }
    default:
      return state
  }
}

// Single hook owning all ProFuoye conversations and background checklist state
export function useProfuoye() {
  const [state, dispatch] = useReducer(profuoyeReducer, undefined, createInitialState)
  const stateRef = useRef(state)

  useEffect(() => {
    stateRef.current = state
  }, [state])

  const chatAbortRef = useRef(null)

  useEffect(() => {
    let cancelled = false

    async function initChecklist() {
      try {
        const items = await getChecklist()
        if (!cancelled) {
          dispatch({ type: 'CHECKLIST_LOADED', items })
        }
      } catch {
        // Checklist is hidden in UI; fail silently so chat remains usable
      }
    }

    initChecklist()
    return () => {
      cancelled = true
      chatAbortRef.current?.abort()
    }
  }, [])

  useEffect(() => {
    save({
      conversations: state.conversations,
      activeId: state.activeId,
      completed: state.completed,
    })
  }, [state.conversations, state.activeId, state.completed])

  const executeChat = useCallback(async (conversationId, messagesForRequest, completedIds) => {
    chatAbortRef.current?.abort()
    const controller = new AbortController()
    chatAbortRef.current = controller
    const timeoutId = window.setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS)

    try {
      const reply = await sendChat(messagesForRequest, completedIds, controller.signal)
      dispatch({ type: 'SEND_SUCCESS', conversationId, reply })
    } catch (err) {
      if (err?.name === 'AbortError' && chatAbortRef.current !== controller) {
        return
      }
      console.error('ProFuoye chat error:', err)
      dispatch({
        type: 'SET_ERROR',
        error: err?.detail || NETWORK_ERROR_MESSAGE,
      })
    } finally {
      window.clearTimeout(timeoutId)
      if (chatAbortRef.current === controller) {
        chatAbortRef.current = null
      }
    }
  }, [])

  const sendMessage = useCallback(
    async (text) => {
      const trimmed = typeof text === 'string' ? text.trim() : ''
      if (!trimmed || stateRef.current.loading) return

      const current = stateRef.current
      const existingConv = current.conversations.find((conv) => conv.id === current.activeId)
      const conversationId = existingConv ? existingConv.id : createConversationId()
      const prevMessages = existingConv ? existingConv.messages : []
      const nextMessages = [...prevMessages, { role: 'user', content: trimmed }]

      dispatch({ type: 'SEND_START', conversationId, messages: nextMessages })
      await executeChat(conversationId, nextMessages, current.completed)
    },
    [executeChat],
  )

  const newChat = useCallback(() => {
    chatAbortRef.current?.abort()
    chatAbortRef.current = null
    dispatch({ type: 'NEW_CHAT' })
  }, [])

  const selectConversation = useCallback((id) => {
    if (stateRef.current.activeId === id) return
    chatAbortRef.current?.abort()
    chatAbortRef.current = null
    dispatch({ type: 'SELECT_CONVERSATION', id })
  }, [])

  const deleteConversation = useCallback((id) => {
    if (stateRef.current.activeId === id) {
      chatAbortRef.current?.abort()
      chatAbortRef.current = null
    }
    dispatch({ type: 'DELETE_CONVERSATION', id })
  }, [])

  const dismissError = useCallback(() => {
    dispatch({ type: 'DISMISS_ERROR' })
  }, [])

  const retry = useCallback(async () => {
    const current = stateRef.current
    if (current.loading) return

    const activeConv = current.conversations.find((conv) => conv.id === current.activeId)
    if (!activeConv || activeConv.messages.length === 0) return

    const lastMessage = activeConv.messages[activeConv.messages.length - 1]
    if (lastMessage?.role === 'user') {
      dispatch({
        type: 'SEND_START',
        conversationId: activeConv.id,
        messages: activeConv.messages,
      })
      await executeChat(activeConv.id, activeConv.messages, current.completed)
    }
  }, [executeChat])

  const activeConversation = state.conversations.find((conv) => conv.id === state.activeId) || null
  const messages = activeConversation ? activeConversation.messages : []
  const sortedConversations = [...state.conversations].sort((a, b) => b.updatedAt - a.updatedAt)

  return {
    conversations: sortedConversations,
    activeId: state.activeId,
    messages,
    loading: state.loading,
    error: state.error,
    sendMessage,
    newChat,
    selectConversation,
    deleteConversation,
    dismissError,
    retry,
  }
}
