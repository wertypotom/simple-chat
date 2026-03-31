# Simple Chat

A powerful, multi-agent chat interface built with Next.js and the Vercel AI SDK. This project allows users to swap between different AI personalities (agents) and provides a sleek, modern UI for real-time interactions.

## Technologies Used

- **Core**: [Next.js 16.2](https://nextjs.org/) (App Router)
- **AI Framework**: [Vercel AI SDK](https://sdk.vercel.ai/docs)
- **Model Provider**: [OpenAI](https://openai.com/) (GPT-4o)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & CSS Modules
- **Icons**: [Lucide React](https://lucide.dev/)
- **Text Rendering**: [React Markdown](https://github.com/remarkjs/react-markdown)

## 🛠️ Getting Started

### 1. Configure Environment Variables
Create a `.env.local` file in the root directory and add your OpenAI API key:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

- `src/app/`: Next.js App Router tracks (API routes and page layouts).
  - `api/chat/route.ts`: Core AI streaming endpoint.
- `src/components/`: Reusable React components (ChatWindow, MessageBubble, AgentSelector, etc.).
- `src/lib/`: Shared utilities and constants.
  - `agents.ts`: Configuration for predefined AI personalities.

## 🌀 Key Workflows

### Adding New Agents
To add a new AI personality, simply add a new object to the `PRESET_AGENTS` array in `src/lib/agents.ts`:
```typescript
{
  id: 'unique-id',
  name: 'Agent Name',
  systemPrompt: 'You are a [personality description]...',
}
```

### Modifying the API Logic
The streaming logic is handled in `src/app/api/chat/route.ts`. You can adjust the model (currently `gpt-4o`) or add additional AI SDK features there.
