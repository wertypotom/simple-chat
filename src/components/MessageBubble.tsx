'use client'

import type { FC } from 'react'
import ReactMarkdown from 'react-markdown'
import { TypingIndicator } from './TypingIndicator'
import styles from './MessageBubble.module.css'

interface Props {
  id: string
  role: 'user' | 'assistant' | 'system' | 'data' | string
  content: string
}

export const MessageBubble: FC<Props> = ({ role, content }) => {
  const isUser = role === 'user'

  return (
    <div className={`${styles.wrapper} ${isUser ? styles.user : styles.assistant}`}>
      <div className={`${styles.bubble} ${isUser ? styles.bubbleUser : styles.bubbleAssistant}`}>
        {!isUser && !content ? (
          <TypingIndicator />
        ) : (
          <ReactMarkdown>{content}</ReactMarkdown>
        )}
      </div>
    </div>
  )
}
