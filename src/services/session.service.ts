import { ConversationSession, ConversationMessage } from '../types/index.js';
import { generateConversationId } from '../utils/helpers.js';
import { config } from '../config/env.js';

// In-memory session storage (use Redis in production)
const sessions = new Map<string, ConversationSession>();

const SESSION_TIMEOUT_MS = config.sessionTimeoutHours * 60 * 60 * 1000;

/**
 * Get or create a conversation session
 */
export function getOrCreateSession(
  conversationId: string | null,
  visitorId: string,
  userId?: string
): ConversationSession {
  // Try to get existing session
  if (conversationId && sessions.has(conversationId)) {
    const session = sessions.get(conversationId)!;
    
    // Check if session expired
    if (Date.now() - session.lastActivityAt < SESSION_TIMEOUT_MS) {
      session.lastActivityAt = Date.now();
      return session;
    }
    
    // Session expired, delete it
    sessions.delete(conversationId);
  }
  
  // Create new session
  const newSession: ConversationSession = {
    conversationId: generateConversationId(),
    visitorId,
    userId,
    messages: [],
    createdAt: Date.now(),
    lastActivityAt: Date.now(),
  };
  
  sessions.set(newSession.conversationId, newSession);
  return newSession;
}

/**
 * Add message to conversation session
 */
export function addMessageToSession(
  conversationId: string,
  role: 'user' | 'assistant',
  content: string
): void {
  const session = sessions.get(conversationId);
  if (!session) return;
  
  const message: ConversationMessage = {
    role,
    content,
    timestamp: Date.now(),
  };
  
  session.messages.push(message);
  session.lastActivityAt = Date.now();
  
  // Keep only last 20 messages to save memory
  if (session.messages.length > 20) {
    session.messages = session.messages.slice(-20);
  }
}

/**
 * Get conversation history for OpenAI
 */
export function getConversationHistory(conversationId: string): Array<{ role: string; content: string }> {
  const session = sessions.get(conversationId);
  if (!session) return [];
  
  return session.messages.map(msg => ({
    role: msg.role,
    content: msg.content,
  }));
}

/**
 * Clear expired sessions (call periodically)
 */
export function clearExpiredSessions(): void {
  const now = Date.now();
  for (const [id, session] of sessions.entries()) {
    if (now - session.lastActivityAt > SESSION_TIMEOUT_MS) {
      sessions.delete(id);
    }
  }
}

// Run cleanup every hour
setInterval(clearExpiredSessions, 60 * 60 * 1000);
