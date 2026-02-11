import { v4 as uuidv4 } from 'uuid';

/**
 * Generate a unique conversation ID
 */
export function generateConversationId(): string {
  return `conv_${Date.now()}_${uuidv4().substring(0, 8)}`;
}

/**
 * Generate a unique product SKU
 */
export function generateSku(): string {
  return `SKU${Math.random().toString().substring(2, 9)}`;
}

/**
 * Normalize query string for product search
 */
export function normalizeQuery(query: string): string {
  return query.toLowerCase().trim();
}

/**
 * Extract keywords from query
 */
export function extractKeywords(query: string): string[] {
  const stopWords = ['show', 'me', 'find', 'get', 'looking', 'for', 'want', 'need', 'i', 'a', 'an', 'the'];
  const words = query.toLowerCase().split(/\s+/);
  return words.filter(word => !stopWords.includes(word) && word.length > 2);
}

/**
 * Check if query is product-related
 */
export function isProductQuery(query: string): boolean {
  const keywords = normalizeQuery(query);
  const productIndicators = [
    'show', 'find', 'search', 'looking', 'want', 'need', 'buy', 'purchase',
    'yarn', 'paint', 'canvas', 'brush', 'craft', 'supplies', 'color', 'red', 'blue'
  ];
  return productIndicators.some(keyword => keywords.includes(keyword));
}

/**
 * Format price for API response
 */
export function formatPrice(price: number): string {
  return JSON.stringify({
    numberPrice: price.toFixed(2),
    price: `$${price.toFixed(2)}`,
    orgPrice: price > 10 ? `$${(price * 1.2).toFixed(2)}` : undefined
  });
}
