# Aura AI Bridge

Backend API server for the Aura-Chat conversational chatbot.

## Features

- **Express REST API** - POST /chat endpoint
- **OpenAI Integration** - GPT-3.5/GPT-4 powered responses
- **Session Management** - 24-hour conversation persistence
- **Intent Classification** - Automatic intent detection
- **Mock Product Search** - Sample product data for testing
- **TypeScript** - Full type safety
- **CORS Support** - Cross-origin requests enabled

## Setup

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and add your OpenAI API key:

```bash
cp .env.example .env
```

Edit `.env`:
```
OPENAI_API_KEY=sk-your-actual-openai-key
```

### 3. Run Development Server

```bash
pnpm dev
```

Server will start at `http://localhost:3001`

## API Endpoint

### POST /api/chat

**Request:**
```json
{
  "query": "Show me red yarn",
  "conversationId": null,
  "visitorId": "v_1234_xyz",
  "userId": "user_123",
  "homeStoreId": "1056",
  "michaelsStoreId": "1056",
  "guidedSelling": {
    "selectedFilters": []
  }
}
```

**Response:**
```json
{
  "intentType": "search",
  "conversationId": "conv_abc123",
  "textResponse": "Here are some red yarn options:",
  "searchResults": {
    "red yarn": {
      "code": 200,
      "message": "Success",
      "searchResults": {
        "itemIds": ["SKU001", "SKU002"],
        "items": [...],
        "totalResultCount": 2
      }
    }
  },
  "suggestedQueries": ["Wool yarn", "Cotton yarn"],
  "showStartNewChat": true
}
```

## Project Structure

```
aura-ai-bridge/
├── src/
│   ├── index.ts              # Server entry point
│   ├── config/
│   │   └── env.ts            # Environment configuration
│   ├── routes/
│   │   └── chat.ts           # Chat endpoint
│   ├── services/
│   │   ├── openai.service.ts # OpenAI integration
│   │   ├── session.service.ts# Session management
│   │   └── product.service.ts# Mock product data
│   ├── types/
│   │   └── index.ts          # TypeScript definitions
│   └── utils/
│       └── helpers.ts        # Utility functions
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

## Integration with Aura-Chat

In your Aura-Chat frontend example app:

```tsx
<AuraChat
  apiEndpoint="http://localhost:3001/api/chat"
  locale="en-US"
/>
```

## Scripts

- `pnpm dev` - Start development server with hot reload
- `pnpm build` - Build for production
- `pnpm start` - Run production build
- `pnpm typecheck` - Run TypeScript type checking
