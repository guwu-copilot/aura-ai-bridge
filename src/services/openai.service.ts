import OpenAI from 'openai';
import { config } from '../config/env.js';
import { IntentType, IntentAnalysis } from '../types/index.js';
import { isProductQuery } from '../utils/helpers.js';

const openai = new OpenAI({
  apiKey: config.openaiApiKey,
});

const SYSTEM_PROMPT = `You are a helpful and friendly AI assistant.

Your role:
- Answer questions clearly and concisely
- Provide helpful information on any topic
- Be friendly, professional, and respectful
- If you don't know something, say so honestly

Keep responses conversational and easy to understand.`;

/**
 * Analyze user query to determine intent (simplified for general chat)
 */
export async function analyzeIntent(query: string): Promise<IntentAnalysis> {
  // For general chatbot, we'll just use 'product' intent (general conversation)
  // This simplifies the response handling to just AI text
  return {
    intentType: 'product',
    confidence: 1.0,
    keywords: [],
    isProductSearch: false,
  };
}

/**
 * Generate chat response using OpenAI
 */
export async function generateChatResponse(
  query: string,
  conversationHistory: Array<{ role: string; content: string }>,
  intentType: IntentType
): Promise<string> {
  try {
    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...conversationHistory.map(msg => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
      })),
      { role: 'user', content: query },
    ];
    
    const completion = await openai.chat.completions.create({
      model: config.openaiModel,
      messages,
      max_tokens: 500, // Increased for more detailed responses
      temperature: 0.7,
    });
    
    return completion.choices[0]?.message?.content || 'I can help you with that!';
    
  } catch (error) {
    console.error('OpenAI API error:', error);
    return "I'm here to help! Let me know what you'd like to know.";
  }
}

/**
 * Generate canned response for specific intents
 */
export function getCannedResponse(intentType: IntentType, query: string): string | null {
  switch (intentType) {
    case 'irrelevant':
      return "I'm here to help you with craft supplies and art materials! What project are you working on?";
    
    case 'support':
      return "I can help direct you to customer support. Let me get you to the right page.";
    
    default:
      return null;
  }
}
