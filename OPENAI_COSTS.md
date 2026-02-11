# OpenAI ChatGPT API - Costs & Usage Guide

**Last Updated:** February 10, 2026  
**Current Configuration:** GPT-3.5-Turbo (default)

---

## 💰 YES, OpenAI API is PAID - You Will Be Charged

**Important:** The OpenAI API is **NOT FREE**. You are charged based on:
1. **Token usage** (input + output tokens)
2. **Model used** (GPT-3.5 is cheaper, GPT-4 is more expensive)

---

## 🔑 How the API Works in Your Chatbot

### Current Setup

```typescript
// Location: aura-ai-bridge/src/services/openai.service.ts

const openai = new OpenAI({
  apiKey: config.openaiApiKey, // Your API key from .env
});

// When user sends a message:
const completion = await openai.chat.completions.create({
  model: 'gpt-3.5-turbo',    // Model name
  messages: [
    { role: 'system', content: 'You are a helpful assistant...' },
    { role: 'user', content: 'What is AI?' },
  ],
  max_tokens: 500,             // Maximum response length
  temperature: 0.7,            // Creativity level (0-1)
});
```

### What Happens:

1. **User types:** "What is artificial intelligence?"
2. **Your backend sends:**
   - System prompt (~20 tokens)
   - Conversation history (~100-500 tokens depending on history)
   - User's new message (~10 tokens)
   - **Total Input:** ~130-530 tokens

3. **OpenAI responds:**
   - AI generates response (~100-300 tokens)
   - **Total Output:** ~100-300 tokens

4. **You pay for:** Input tokens + Output tokens

---

## 💵 Pricing (as of February 2026)

### GPT-3.5-Turbo (Recommended for Chat)

| Type | Cost | Example |
|------|------|---------|
| **Input tokens** | $0.0015 per 1K tokens | 1,000 input tokens = $0.0015 |
| **Output tokens** | $0.002 per 1K tokens | 1,000 output tokens = $0.002 |

**Average chat message cost:** ~$0.001 - $0.003 per message

### GPT-4 Turbo (More Powerful, More Expensive)

| Type | Cost | Example |
|------|------|---------|
| **Input tokens** | $0.01 per 1K tokens | 1,000 input tokens = $0.01 |
| **Output tokens** | $0.03 per 1K tokens | 1,000 output tokens = $0.03 |

**Average chat message cost:** ~$0.01 - $0.04 per message

### GPT-4o (Latest, Best Value)

| Type | Cost | Example |
|------|------|---------|
| **Input tokens** | $0.005 per 1K tokens | 1,000 input tokens = $0.005 |
| **Output tokens** | $0.015 per 1K tokens | 1,000 output tokens = $0.015 |

**Average chat message cost:** ~$0.003 - $0.01 per message

---

## 🧮 Cost Calculator Examples

### Scenario 1: Development Testing (You)

**Assumptions:**
- 100 test messages per day
- Average 200 input + 200 output tokens per message
- Model: GPT-3.5-Turbo

**Daily Cost:**
```
Input:  100 messages × 200 tokens = 20,000 tokens = $0.03
Output: 100 messages × 200 tokens = 20,000 tokens = $0.04
Total:  $0.07 per day = ~$2.10 per month
```

### Scenario 2: Small Production App

**Assumptions:**
- 1,000 users per month
- Each user sends 5 messages
- Average 250 input + 250 output tokens per message
- Model: GPT-3.5-Turbo

**Monthly Cost:**
```
Messages: 1,000 users × 5 = 5,000 messages

Input:  5,000 × 250 = 1,250,000 tokens = $1.88
Output: 5,000 × 250 = 1,250,000 tokens = $2.50
Total:  ~$4.38 per month
```

### Scenario 3: Active Production App

**Assumptions:**
- 10,000 users per month
- Each user sends 10 messages
- Average 300 input + 300 output tokens per message
- Model: GPT-3.5-Turbo

**Monthly Cost:**
```
Messages: 10,000 users × 10 = 100,000 messages

Input:  100,000 × 300 = 30,000,000 tokens = $45
Output: 100,000 × 300 = 30,000,000 tokens = $60
Total:  ~$105 per month
```

### Scenario 4: Heavy Usage with GPT-4

**Assumptions:**
- 100,000 messages per month
- Average 300 input + 300 output tokens per message
- Model: GPT-4 Turbo

**Monthly Cost:**
```
Input:  30,000,000 tokens = $300
Output: 30,000,000 tokens = $900
Total:  ~$1,200 per month
```

---

## 📊 Token Breakdown

### What is a Token?

A token is approximately:
- **~4 characters** in English
- **~0.75 words**

Examples:
- "Hello" = 1 token
- "What is AI?" = 4 tokens
- "Can you explain artificial intelligence?" = 7 tokens

### Your Current Setup (Per Message)

```
┌────────────────────────────────────────────┐
│           Token Usage Per Message          │
├────────────────────────────────────────────┤
│ System Prompt:        ~30 tokens (fixed)  │
│ Conversation History: 0-500 tokens        │
│ User Message:         5-100 tokens        │
│ AI Response:          50-500 tokens       │
├────────────────────────────────────────────┤
│ TOTAL:               85-1,130 tokens      │
└────────────────────────────────────────────┘

Average: ~300-400 tokens per interaction
```

### Current Configuration

In your code (`openai.service.ts`):

```typescript
max_tokens: 500  // Maximum AI response length
```

This limits the response to 500 tokens (~375 words), which controls costs.

---

## 🎯 How to Monitor Your Usage

### 1. OpenAI Dashboard

Visit: https://platform.openai.com/usage

You can see:
- ✅ Total tokens used (daily/monthly)
- ✅ Cost breakdown by model
- ✅ API requests count
- ✅ Current billing period

### 2. Set Billing Limits

Visit: https://platform.openai.com/account/billing/limits

You can:
- ✅ Set monthly spending limits
- ✅ Get email alerts when reaching threshold
- ✅ Hard cap to prevent overages

**Recommended for testing:**
```
Soft Limit: $10/month
Hard Limit: $20/month
```

### 3. Add Logging in Your Code

Track usage in your backend:

```typescript
// aura-ai-bridge/src/services/openai.service.ts

const completion = await openai.chat.completions.create({
  model: config.openaiModel,
  messages,
  max_tokens: 500,
  temperature: 0.7,
});

// Log usage
console.log(`[OpenAI Usage]`, {
  model: config.openaiModel,
  promptTokens: completion.usage?.prompt_tokens,
  completionTokens: completion.usage?.completion_tokens,
  totalTokens: completion.usage?.total_tokens,
  estimatedCost: (completion.usage?.total_tokens || 0) * 0.000002, // Rough estimate
});
```

---

## 💡 Cost Optimization Tips

### 1. Use GPT-3.5-Turbo (Already Configured)

✅ **You're already using this** - it's 10x cheaper than GPT-4

```typescript
// .env
OPENAI_MODEL=gpt-3.5-turbo  // $0.002 per 1K tokens
```

### 2. Limit Conversation History

Currently keeping last 20 messages:

```typescript
// sessionManager.ts
if (session.messages.length > 20) {
  session.messages = session.messages.slice(-20);
}
```

**Reduce to 10 for lower costs:**
```typescript
if (session.messages.length > 10) {
  session.messages = session.messages.slice(-10);
}
```

### 3. Reduce max_tokens

```typescript
// Current
max_tokens: 500  // ~$0.001 per response

// Reduce to 200 for shorter responses
max_tokens: 200  // ~$0.0004 per response
```

### 4. Cache Responses (Advanced)

Store common questions/answers:

```typescript
const responseCache = new Map<string, string>();

if (responseCache.has(query)) {
  return responseCache.get(query)!; // Free!
}

const response = await generateChatResponse(...);
responseCache.set(query, response);
return response;
```

### 5. Add Rate Limiting

Prevent abuse:

```typescript
// Limit: 10 messages per user per hour
const userLimits = new Map<string, number>();
```

---

## 🚨 Important Warnings

### 1. API Key Security

⚠️ **NEVER commit your API key to git!**

```bash
# .gitignore already includes:
.env
.env.local
```

If leaked, anyone can use your key and charge YOUR account.

### 2. Set Billing Limits

⚠️ **Set limits immediately** after getting your API key:

1. Go to: https://platform.openai.com/account/billing/limits
2. Set soft limit: $10
3. Set hard limit: $20
4. Enable email alerts

### 3. Monitor Daily

⚠️ Check usage dashboard daily for the first week:

https://platform.openai.com/usage

### 4. Production Rate Limiting

Before going public, add rate limiting to prevent abuse:

```typescript
import rateLimit from 'express-rate-limit';

const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // 20 requests per 15 min per IP
});

app.use('/api/chat', chatLimiter);
```

---

## 📱 Getting Your OpenAI API Key

### Step 1: Sign Up

1. Go to: https://platform.openai.com/signup
2. Create account (email or Google)
3. Verify email

### Step 2: Add Payment Method

1. Go to: https://platform.openai.com/account/billing
2. Add credit card
3. OpenAI gives $5 free credit for new accounts (expires after 3 months)

### Step 3: Create API Key

1. Go to: https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Name it: "Aura Chat Development"
4. Copy the key (starts with `sk-...`)
5. **SAVE IT NOW** - you can't see it again!

### Step 4: Add to Your Project

```bash
cd aura-ai-bridge
# Edit .env file
```

```env
OPENAI_API_KEY=sk-proj-YOUR-ACTUAL-KEY-HERE
```

---

## 🧪 Testing Cost Estimator

Test your actual costs:

```bash
cd aura-ai-bridge
node test-api.js
```

This runs 4 test queries. Check the OpenAI dashboard to see actual cost.

Expected: ~$0.01 for all 4 tests

---

## 📈 Scaling Costs

| Users/Month | Messages/User | Monthly Cost (GPT-3.5) | Monthly Cost (GPT-4) |
|-------------|---------------|------------------------|----------------------|
| 100 | 5 | $0.44 | $6.00 |
| 1,000 | 5 | $4.38 | $60.00 |
| 10,000 | 5 | $43.75 | $600.00 |
| 10,000 | 20 | $175.00 | $2,400.00 |
| 100,000 | 5 | $437.50 | $6,000.00 |
| 100,000 | 20 | $1,750.00 | $24,000.00 |

**Recommendation:** Start with GPT-3.5-Turbo, monitor costs, upgrade to GPT-4 only if needed.

---

## 🔄 Alternative Free Options

If you want to avoid costs entirely:

### 1. Local LLMs (Free but requires powerful hardware)

- **Ollama** - Run Llama 3 locally
- **LM Studio** - Desktop app for local models
- **llama.cpp** - C++ implementation

### 2. Free Tier APIs (Limited)

- **Hugging Face Inference API** - Free tier available
- **Cohere** - Free tier: 100 calls/min
- **Google PaLM API** - Free tier with limits

### 3. Hardcoded Responses (No AI)

Replace OpenAI with rule-based responses (free but limited):

```typescript
const responses = {
  greeting: "Hello! How can I help you?",
  help: "I'm here to assist with your questions!",
  // etc.
};
```

---

## 📞 Support & Resources

- **OpenAI Pricing:** https://openai.com/pricing
- **Token Counter:** https://platform.openai.com/tokenizer
- **API Docs:** https://platform.openai.com/docs
- **Usage Dashboard:** https://platform.openai.com/usage
- **Billing Settings:** https://platform.openai.com/account/billing

---

## ✅ Summary

**For Your Current Setup:**

1. ✅ Using GPT-3.5-Turbo (cheapest)
2. ✅ Limited to 500 tokens per response
3. ✅ Keeping last 20 messages in history
4. ⚠️ Need to set billing limits
5. ⚠️ Need to add rate limiting for production

**Expected Costs (Development):**
- **Testing (100 messages):** ~$0.05-0.10/day = $1.50-3.00/month
- **Light production (1K users, 5 msg):** ~$4-5/month
- **Active production (10K users, 10 msg):** ~$100/month

**Get Started:**
1. Sign up at https://platform.openai.com
2. Add payment method
3. Get API key
4. Add to `.env` file
5. Set billing limits ($10 soft, $20 hard)
6. Start testing!

---

**Bottom Line:** OpenAI API charges you per token. Start with GPT-3.5-Turbo (~$0.002 per message) and monitor costs daily. Set billing limits to avoid surprises!
