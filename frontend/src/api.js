import { API_BASE_URL } from './config.js'

// Fetch the ordered onboarding checklist items from the backend
export async function getChecklist() {
  let response
  try {
    response = await fetch(`${API_BASE_URL}/checklist`)
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running.')
  }

  if (!response.ok) {
    throw new Error('Cannot reach the server. Check that the backend is running.')
  }

  let data
  try {
    data = await response.json()
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running.')
  }

  if (!data || !Array.isArray(data.items)) {
    throw new Error('Cannot reach the server. Check that the backend is running.')
  }

  return data.items
}

// Send full conversation history and completed checklist IDs to POST /chat
export async function sendChat(messages, completed, signal) {
  const payload = {
    messages: messages.map(({ role, content }) => ({ role, content })),
    completed,
  }

  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    signal,
  })

  if (!response.ok) {
    let detail = null
    try {
      const errorData = await response.json()
      if (errorData && typeof errorData.detail === 'string' && errorData.detail.trim()) {
        detail = errorData.detail
      }
    } catch {
      // Ignore non-JSON error bodies
    }

    const err = new Error(detail || `Chat request failed with status ${response.status}`)
    if (detail) {
      err.detail = detail
    }
    throw err
  }

  const data = await response.json()
  if (!data || typeof data.reply !== 'string') {
    throw new Error('Invalid chat response from server.')
  }

  return data.reply
}
