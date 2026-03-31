import { createOpenAI } from '@ai-sdk/openai'
import { streamText } from 'ai'

export const maxDuration = 300

// Initialize the OpenAI provider with the standard edge-compatible configuration
// This requires OPENAI_API_KEY in your .env.local
const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(req: Request) {
  try {
    const { messages, systemPrompt } = await req.json()

    // Create a generic fallback prompt if no agent override was provided
    const basePrompt = systemPrompt || 'You are a helpful assistant.'

    const result = streamText({
      model: openai('gpt-4o'),
      system: basePrompt,
      messages,
    })

    return result.toTextStreamResponse()
  } catch (error: any) {
    console.error('Chat API Error:', error)
    return new Response(JSON.stringify({ error: error.message }), { status: 500 })
  }
}
