import { ChangeEvent } from 'react'
import { Agent } from '@/lib/agents'
import styles from './AgentSelector.module.css'

interface Props {
  agents: Agent[]
  value: string
  onChange: (id: string) => void
  disabled?: boolean
}

export function AgentSelector({ agents, value, onChange, disabled }: Props) {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value)
  }

  return (
    <select
      className={styles.select}
      value={value}
      onChange={handleChange}
      disabled={disabled}
      aria-label="Select Agent"
    >
      <optgroup label="Agents">
        {agents.map((a) => (
          <option key={a.id} value={a.id}>
            {a.name}
          </option>
        ))}
      </optgroup>
    </select>
  )
}
