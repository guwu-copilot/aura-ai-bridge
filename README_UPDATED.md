# Aura AI Bridge

AI chat backend for Ohlalas e-commerce platform. Handles chat conversations, product recommendations, and AI responses.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env to set OHLALAS_API_URL
# OHLALAS_API_URL=http://localhost:4000

# Start development server
npm run dev
```

Server will start on **http://localhost:3001**

## 📋 Prerequisites

- Node.js 20+
- ohlalas-api running on port 4000 (for product data)

## 🔧 Environment Variables

Create `.env` file with:

```env
PORT=3001
NODE_ENV=development

# Ohlalas API Connection
OHLALAS_API_URL=http://localhost:4000

# OpenAI Configuration (PLACEHOLDER - Not used in Phase 1)
# OPENAI_API_KEY=sk-...
# OPENAI_MODEL=gpt-4-turbo

# CORS
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173

# Session
SESSION_TIMEOUT_HOURS=24
```

## 📦 Scripts

```bash
npm run dev          # Start dev server with hot reload
npm run build        # Build for production
npm start            # Run production build
npm run typecheck    # TypeScript type checking
```

## 🔌 API Endpoints

### Health Check

```bash
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-02-10T12:00:00.000Z",
  "ohlalasApi": "connected"
}
```

### Send Chat Message

```bash
POST /api/chat
Content-Type: application/json

{
  "message": "Show me yoga mats",
  "sessionId": "session-123",
  "visitorId": "visitor-123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "I'd be happy to help you find the perfect yoga mat!...",
  "showProducts": true,
  "products": [
    {
      "skuNumber": "prod-uuid",
      "productName": "Hot Yoga Elite Mat",
      "itemPrice": "$79.99",
      "largeImageUrl": "https://...",
      "overallRating": 4.8,
      "commentCount": 1204,
      "asin": "B08MOCK001",
      "amazonUrl": "https://amazon.com/dp/B08MOCK001",
      "primeEligible": true
    }
  ],
  "showEmailCapture": false
}
```

## 🤖 Mock AI Service (Phase 1)

Currently using **MockAIService** instead of real OpenAI:

**Features:**
- Pattern-based responses
- Product search integration
- Email capture triggers
- Simulates 800ms thinking delay

**Example responses:**
- "yoga mat" → Recommends yoga mats
- "fitness" → Shows fitness equipment
- "price" → Explains price range
- "discount" → Triggers email capture

**When OpenAI is integrated (Phase 2):**
- Replace `MockAIService` with `OpenAIService`
- Add `OPENAI_API_KEY` to `.env`
- Enable function calling for dynamic responses

## 🔗 Integration with ohlalas-api

This service connects to ohlalas-api to fetch real products:

```typescript
// Fetches from ohlalas-api
const products = await searchProducts('yoga mat');

// Returns products from PostgreSQL database
```

**Connection flow:**
1. User sends chat message
2. MockAI processes message
3. If products needed, fetches from ohlalas-api
4. Returns AI response + product cards

## 🧪 Testing

### Test with curl

```bash
# Health check
curl http://localhost:3001/health

# Send chat message
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Show me yoga mats",
    "sessionId": "test-session",
    "visitorId": "test-visitor"
  }'

# Ask about prices
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "How much do yoga mats cost?",
    "sessionId": "test-session",
    "visitorId": "test-visitor"
  }'
```

### Test Email Capture

```bash
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Do you have any discounts?",
    "sessionId": "test-session",
    "visitorId": "test-visitor"
  }'
```

Response will include `showEmailCapture: true`

## 📊 Mock AI Patterns

The MockAI service recognizes these patterns:

| User Message | AI Response | Shows Products |
|--------------|-------------|----------------|
| "yoga mat" | Recommends yoga mats | ✅ Yes |
| "fitness equipment" | Shows fitness products | ✅ Yes |
| "meditation" | Recommends meditation cushions | ✅ Yes |
| "price" | Explains price range | ❌ No |
| "discount" | Triggers email capture | ❌ No |
| "beginner" | Recommends starter products | ✅ Yes |
| "travel" | Shows travel yoga mat | ✅ Yes |
| "hot yoga" | Recommends Hot Yoga Elite Mat | ✅ Yes |

## 🔌 Service Architecture

```
Frontend (ohlalas-hub:3000)
    ↓
aura-ai-bridge (this service:3001)
    ↓
ohlalas-api (products:4000)
    ↓
PostgreSQL (product database)
```

## 🚀 Future: OpenAI Integration

When ready to add real AI (Phase 2):

1. **Get OpenAI API key**
   ```bash
   https://platform.openai.com/api-keys
   ```

2. **Update .env**
   ```env
   OPENAI_API_KEY=sk-proj-...
   OPENAI_MODEL=gpt-4-turbo
   ```

3. **Replace MockAI with OpenAI**
   ```typescript
   // In chat routes
   import { openAIService } from './services/openai.service.js';
   
   // Instead of mockAI.chat()
   const response = await openAIService.chat(message, conversationHistory);
   ```

4. **Enable function calling**
   ```typescript
   const functions = [
     {
       name: 'recommend_product',
       description: 'Recommend products based on user needs',
       parameters: { category: 'string', requirements: 'string' }
     }
   ];
   ```

## 🐛 Troubleshooting

### ohlalas-api Connection Failed

**Error:** `Failed to fetch products`

**Solutions:**
1. Check ohlalas-api is running: `curl http://localhost:4000/health`
2. Verify `OHLALAS_API_URL` in `.env`
3. Check CORS settings in ohlalas-api

### No Products Returned

**Error:** Empty products array

**Solutions:**
1. Make sure database is seeded: `cd ohlalas-api && npm run db:seed`
2. Test API directly: `curl http://localhost:4000/api/products`
3. Check database connection in ohlalas-api

### Port Already in Use

**Error:** `Port 3001 is already in use`

**Solutions:**
```bash
# Windows: Find process
netstat -ano | findstr :3001
# Kill process
taskkill /PID <PID> /F

# Or change port in .env
PORT=3002
```

## 📁 Project Structure

```
aura-ai-bridge/
├── src/
│   ├── index.ts                  # Server entry point
│   ├── routes/
│   │   └── chat.ts               # Chat endpoints
│   ├── services/
│   │   ├── mock-ai.service.ts    # Mock AI (Phase 1)
│   │   ├── openai.service.ts     # OpenAI (Phase 2)
│   │   ├── product.service.ts    # Product search
│   │   └── session.service.ts    # Session management
│   ├── types/
│   │   └── index.ts              # TypeScript types
│   ├── config/
│   │   └── env.ts                # Environment config
│   └── utils/
│       └── helpers.ts            # Helper functions
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

## 🔗 Related Services

- **ohlalas-api** (Port 4000) - Main backend
- **ohlalas-hub** (Port 3000) - Frontend website
- **Aura-Chat** - Chat component library

## 📝 Next Steps

After setting up aura-ai-bridge:

1. ✅ Start server and verify endpoints
2. ⏭️ Set up ohlalas-hub frontend
3. ⏭️ Test complete chat flow
4. ⏭️ Integrate email capture
5. ⏭️ Add OpenAI (Phase 2)

## 🆘 Support

See main **DEVELOPMENT_SETUP.md** in APP/ directory for complete setup guide.
