'use client'

import React, { FormEvent, type ChangeEvent } from 'react'
import { SendHorizontal } from 'lucide-react'
import styles from './ChatInput.module.css'

interface Props {
  value: string
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void
  onSubmit: (e: FormEvent<HTMLFormElement>) => void
  isLoading?: boolean
}

export function ChatInput({ value, onChange, onSubmit, isLoading }: Props) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      const simulateSubmitEvent = {
        preventDefault: () => {},
      } as unknown as FormEvent<HTMLFormElement>
      onSubmit(simulateSubmitEvent)
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <textarea
        className={styles.textarea}
        placeholder="Start typing..."
        value={value}
        onChange={onChange}
        onKeyDown={handleKeyDown}
        disabled={isLoading}
        rows={1}
      />
      <button
        type="submit"
        disabled={isLoading || !value?.trim()}
        className={styles.button}
        aria-label="Send message"
      >
        {isLoading ? <span className={styles.spinner} /> : <SendHorizontal size={20} />}
      </button>
    </form>
  )
}
