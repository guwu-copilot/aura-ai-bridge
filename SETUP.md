# Aura AI Bridge - Setup Instructions

## Prerequisites

- Node.js 18+ installed
- OpenAI API key (get one at https://platform.openai.com/api-keys)

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Edit the `.env` file and add your OpenAI API key:

```env
OPENAI_API_KEY=sk-your-actual-openai-key-here
```

### 3. Start the Development Server

```bash
npm run dev
```

You should see:
```
🚀 Aura AI Bridge Server Started
Environment: development
Port: 3001
URL: http://localhost:3001
✅ Ready to accept chat requests!
```

### 4. Test the API

#### Health Check
```bash
curl http://localhost:3001/api/health
```

#### Chat Request
```bash
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "query": "Show me red yarn",
    "conversationId": null,
    "visitorId": "test_visitor_123"
  }'
```

## Integrating with Aura-Chat Frontend

In your Aura-Chat example app (`example/src/App.tsx`), update the `apiEndpoint`:

```tsx
<AuraChat
  apiEndpoint="http://localhost:3001/api/chat"
  locale="en-US"
/>
```

## Troubleshooting

### Error: Missing OPENAI_API_KEY

Make sure you've created a `.env` file and added your OpenAI API key.

### CORS Error

Check that `ALLOWED_ORIGINS` in `.env` includes your frontend URL (default: `http://localhost:5173`).

### Port Already in Use

Change the `PORT` in `.env` to a different value (e.g., 3002).

## Project Structure

```
aura-ai-bridge/
├── src/
│   ├── index.ts              # Server entry point
│   ├── config/
│   │   └── env.ts            # Environment configuration
│   ├── routes/
│   │   └── chat.ts           # Chat API endpoint
│   ├── services/
│   │   ├── openai.service.ts # OpenAI integration
│   │   ├── session.service.ts# Session management
│   │   └── product.service.ts# Mock product data
│   ├── types/
│   │   └── index.ts          # TypeScript types
│   └── utils/
│       └── helpers.ts        # Utility functions
└── .env                      # Configuration (not in git)
```
