'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageBubble } from './MessageBubble'
import { ChatInput } from './ChatInput'
import { AgentSelector } from './AgentSelector'
import { PRESET_AGENTS } from '@/lib/agents'
import styles from './ChatWindow.module.css'

export function ChatWindow() {
  const bottomRef = useRef<HTMLDivElement>(null)
  
  // States managed manually to match core app behavior
  const [messages, setMessages] = useState<any[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const [activeAgentId, setActiveAgentId] = useState(PRESET_AGENTS[0].id)
  const activeAgent = PRESET_AGENTS.find(a => a.id === activeAgentId) || PRESET_AGENTS[0]

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value)
  }

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return
    
    setError(null)
    setIsLoading(true)

    const userMsg = { id: Date.now().toString(), role: 'user', content: text }
    const assistantId = (Date.now() + 1).toString()
    const newMessages = [...messages, userMsg]
    
    setMessages([...newMessages, { id: assistantId, role: 'assistant', content: '' }])

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          systemPrompt: activeAgent.systemPrompt
        })
      })

      if (!response.ok) throw new Error('Failed to fetch')

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let assistantContent = ''

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          
          const chunk = decoder.decode(value)
          assistantContent += chunk
          setMessages(prev => prev.map(m => 
            m.id === assistantId ? { ...m, content: assistantContent } : m
          ))
        }
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const text = input.trim()
    if (text) {
      setInput('')
      sendMessage(text)
    }
  }

  return (
    <div className={styles.layout}>
      <div className={styles.root}>
        <header className={styles.header}>
          <div className={styles.logo} aria-hidden="true">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          </div>
          <h1 className={styles.title}>Simple Chat</h1>
          <div style={{ display: 'flex', gap: '0.5rem', marginLeft: 'auto' }}>
            <AgentSelector
              agents={PRESET_AGENTS}
              value={activeAgentId}
              disabled={isLoading}
              onChange={setActiveAgentId}
            />
          </div>
        </header>

        <div className={styles.messages} role="log" aria-live="polite">
          {messages.length === 0 && (
            <p className={styles.empty}>Send a message to start chatting with {activeAgent.name}…</p>
          )}
          {messages.map((m) => (
            <MessageBubble
              key={m.id}
              id={m.id}
              role={m.role}
              content={m.content}
            />
          ))}
          {error && <p className={styles.error}>Error: {error}</p>}
          <div ref={bottomRef} />
        </div>

        <ChatInput
          value={input}
          onChange={handleInputChange}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
      </div>
    </div>
  )
}
