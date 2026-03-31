import { ChatWindow } from '@/components/ChatWindow'

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ChatWindow />
    </main>
  )
}
