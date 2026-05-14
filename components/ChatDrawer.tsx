'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'
import { MaterialIcon } from './MaterialIcon'

type ChatMessage = {
  role: 'user' | 'assistant'
  content: string
}

type StreamEvent = {
  type: 'token' | 'replace' | 'final' | 'done' | 'error'
  content?: string
}

const prompts = [
  'Why is Kutay a strong backend engineer?',
  'Is Kutay suitable for Applied AI Engineer roles?',
  'Summarise his FinTech experience.',
  'Can I schedule a meeting with him?',
  'Tell me about his open-source work.',
]

const API_URL = process.env.NEXT_PUBLIC_AI_API_URL ?? 'http://127.0.0.1:8000'

export function ChatDrawer({
  open,
  onClose,
  initialQuestion,
  onInitialQuestionHandled,
}: {
  open: boolean
  onClose: () => void
  initialQuestion?: { id: number; question: string } | null
  onInitialQuestionHandled?: () => void
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        "Hello! I'm Kutay's digital twin. Ask me anything about his technical background, projects, skills, education, role fit, visa status, or shared personal context.",
    },
  ])

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const abortRef = useRef<AbortController | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages, loading])

  const appendMessage = (message: ChatMessage) => {
    setMessages((current) => [...current, message])
  }

  const updateLastAssistantMessage = (content: string) => {
    setMessages((current) => {
      const next = [...current]
      const lastIndex = next.length - 1

      if (next[lastIndex]?.role === 'assistant') {
        next[lastIndex] = { role: 'assistant', content }
      }

      return next
    })
  }

  const appendToLastAssistantMessage = (chunk: string) => {
    setMessages((current) => {
      const next = [...current]
      const lastIndex = next.length - 1

      if (next[lastIndex]?.role === 'assistant') {
        const previous = next[lastIndex].content === 'Thinking…' ? '' : next[lastIndex].content
        next[lastIndex] = {
          role: 'assistant',
          content: previous + chunk,
        }
      }

      return next
    })
  }

  const handleStreamEvent = (event: StreamEvent) => {
    const content = event.content ?? ''

    if (event.type === 'token') {
      appendToLastAssistantMessage(content)
      return
    }

    if (event.type === 'replace' || event.type === 'final' || event.type === 'error') {
      updateLastAssistantMessage(content || 'I could not generate a response.')
      return
    }

    if (event.type === 'done') {
      return
    }
  }

  const readSSEStream = async (response: Response) => {
    const reader = response.body?.getReader()
    const decoder = new TextDecoder()

    if (!reader) {
      updateLastAssistantMessage('I could not read the streaming response.')
      return
    }

    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()

      if (done) break

      buffer += decoder.decode(value, { stream: true })

      const events = buffer.split('\n\n')
      buffer = events.pop() ?? ''

      for (const rawEvent of events) {
        const dataLine = rawEvent
          .split('\n')
          .find((line) => line.startsWith('data:'))

        if (!dataLine) continue

        const jsonPayload = dataLine.replace(/^data:\s*/, '').trim()

        if (!jsonPayload) continue

        try {
          const event = JSON.parse(jsonPayload) as StreamEvent
          handleStreamEvent(event)
        } catch {
          // Ignore malformed stream chunks instead of breaking the whole chat.
        }
      }
    }
  }

  const getConversationId = () => {
    const storageKey = 'kutay_conversation_id'

    if (typeof window === 'undefined') {
      return crypto.randomUUID()
    }

    const existing = window.sessionStorage.getItem(storageKey)

    if (existing) {
      return existing
    }

    const next = crypto.randomUUID()
    window.sessionStorage.setItem(storageKey, next)

    return next
  }

  const sendMessage = async (message: string) => {
    const trimmed = message.trim()
    if (!trimmed || loading) return

    abortRef.current?.abort()
    abortRef.current = new AbortController()

    appendMessage({ role: 'user', content: trimmed })
    appendMessage({ role: 'assistant', content: 'Thinking…' })

    setInput('')
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/v1/chat/stream`, {
        method: 'POST',
        headers: {
          Accept: 'text/event-stream',
          'Content-Type': 'application/json',
          'X-Conversation-ID': getConversationId(),
        },
        body: JSON.stringify({ message: trimmed }),
        signal: abortRef.current.signal,
      })

      if (!response.ok) {
        throw new Error('Request failed')
      }

      await readSSEStream(response)
    } catch (error) {
      if ((error as Error).name === 'AbortError') return

      updateLastAssistantMessage(
        'Something went wrong while contacting the AI backend. Please try again.'
      )
    } finally {
      setLoading(false)
      abortRef.current = null
    }
  }

  useEffect(() => {
    if (!open || !initialQuestion || loading) return

    sendMessage(initialQuestion.question)
    onInitialQuestionHandled?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialQuestion?.id, loading])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    sendMessage(input)
  }

  return (
    <>
      <button
        onClick={() => (open ? onClose() : null)}
        className={`fixed inset-0 z-[75] bg-black/20 backdrop-blur-[2px] transition-opacity ${open ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        aria-hidden
      />

      <aside
        className={`fixed bottom-4 right-4 top-auto z-[80] h-[80vh] w-[calc(100%-2rem)] max-w-[420px] overflow-hidden rounded-[2rem] transition-transform duration-500 ease-in-out md:inset-y-0 md:right-0 md:top-0 md:h-full md:w-[450px] md:max-w-none md:rounded-none ${open ? 'translate-x-0' : 'translate-x-[120%] md:translate-x-full'
          }`}
        aria-hidden={!open}
      >
        <div className="glass-card flex h-full flex-col border-l border-slate-200 shadow-[-20px_0_40px_rgba(0,0,0,0.2)] dark:border-white/10">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-surface-container-high/50 md:p-6">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/20">
                <MaterialIcon name="auto_awesome" className="text-indigo-600 dark:text-indigo-400" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Kutay&apos;s AI Assistant
                </h3>
                <p className="font-code text-[10px] uppercase tracking-widest text-secondary">
                  {loading ? 'Streaming response' : 'Active & Ready'}
                </p>
              </div>
            </div>

            <button
              className="rounded-full p-2 transition-colors hover:bg-slate-100 dark:hover:bg-white/5"
              onClick={onClose}
              aria-label="Close chat"
            >
              <MaterialIcon name="close" className="text-slate-400" />
            </button>
          </div>

          <div ref={scrollRef} className="scrollbar-hide flex-1 space-y-5 overflow-y-auto p-5 md:p-6">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}
              >
                {message.role === 'assistant' ? (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-[10px] font-bold text-white">
                    AI
                  </div>
                ) : null}

                <div
                  className={`max-w-[85%] whitespace-pre-wrap break-words [overflow-wrap:anywhere] overflow-hidden rounded-2xl p-4 text-sm leading-relaxed ${message.role === 'assistant'
                    ? 'rounded-tl-none border border-indigo-500/20 bg-indigo-500/10 text-slate-800 dark:text-indigo-200'
                    : 'rounded-tr-none bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-2">
              {prompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={loading}
                  onClick={() => sendMessage(prompt)}
                  className="rounded-full border border-slate-200 px-3 py-2 text-left text-xs leading-snug text-slate-700 transition hover:border-indigo-400 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:text-slate-300"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="border-t border-slate-200 p-4 dark:border-white/10">
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-100 p-2 dark:border-white/10 dark:bg-white/5">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about Kutay..."
                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Send message"
              >
                <MaterialIcon name={loading ? 'hourglass_top' : 'arrow_upward'} className="text-[20px]" />
              </button>
            </div>
          </form>
        </div>
      </aside>
    </>
  )
}