/**
 * Mock AI Service - Phase 1 Placeholder
 * 
 * This service simulates AI responses for development and testing.
 * It will be replaced with real OpenAI integration in Phase 2.
 */

import { searchProducts } from './product.service.js';

export class MockAIService {
  /**
   * Generate a mock AI response based on the user's message
   */
  async chat(message: string): Promise<string> {
    // Simulate AI thinking delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const lowerMessage = message.toLowerCase();
    
    // Pattern matching for demo responses
    if (lowerMessage.includes('yoga mat') || lowerMessage.includes('mat')) {
      return "I'd be happy to help you find the perfect yoga mat! We have several great options including our Hot Yoga Elite Mat, which is perfect for hot yoga with its moisture-wicking surface. Would you like to see our yoga mat collection?";
    }
    
    if (lowerMessage.includes('yoga') && !lowerMessage.includes('mat')) {
      return "Great! We have a wonderful selection of yoga products including mats, blocks, straps, and meditation cushions. What specific yoga product are you interested in?";
    }
    
    if (lowerMessage.includes('fitness') || lowerMessage.includes('exercise') || lowerMessage.includes('workout')) {
      return "Perfect! We have excellent fitness equipment including resistance bands, foam rollers, and balance balls. These are great for home workouts. Would you like to see specific options?";
    }
    
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('how much')) {
      return "Our products range from $12.99 to $79.99. I can help you find something within your budget. What type of product are you looking for?";
    }
    
    if (lowerMessage.includes('meditation')) {
      return "Wonderful! Meditation is such a beneficial practice. We have meditation cushions that provide excellent support for extended sitting sessions. Would you like to see details?";
    }
    
    if (lowerMessage.includes('beginner') || lowerMessage.includes('new to')) {
      return "That's great that you're starting out! For beginners, I'd recommend our All-Purpose Yoga Mat and Yoga Block Set. They're perfect for learning and provide excellent support. Would you like to know more?";
    }
    
    if (lowerMessage.includes('travel')) {
      return "For travel, our Travel Yoga Mat is perfect! It's lightweight, foldable, and easily fits in your luggage. Would you like to see more details?";
    }
    
    if (lowerMessage.includes('hot yoga') || lowerMessage.includes('bikram')) {
      return "For hot yoga, I highly recommend our Hot Yoga Elite Mat! It features a moisture-wicking microfiber surface that stays non-slip even when wet. It's specifically designed for intense hot yoga practice.";
    }
    
    if (lowerMessage.includes('discount') || lowerMessage.includes('sale') || lowerMessage.includes('deal')) {
      return "I can offer you a special discount! If you'd like, enter your email and I'll send you a 15% discount code that you can use on your first purchase.";
    }
    
    if (lowerMessage.includes('help') || lowerMessage.includes('hi') || lowerMessage.includes('hello')) {
      return "Hello! I'm here to help you find the perfect wellness and fitness products. Try asking about yoga mats, fitness equipment, or meditation supplies. I can also answer questions about prices, features, or recommend products based on your needs!";
    }
    
    if (lowerMessage.includes('show') || lowerMessage.includes('see') || lowerMessage.includes('view')) {
      return "I'll show you some products that match what you're looking for. Let me search our catalog for you!";
    }
    
    // Default response
    return "Thanks for your message! I'm here to help you find wellness and fitness products. Try asking about:\n• Yoga mats and accessories\n• Fitness equipment\n• Meditation supplies\n• Product prices and features\n\nWhat are you interested in?";
  }
  
  /**
   * Determine if we should show products based on the message
   */
  shouldShowProducts(message: string): boolean {
    const lowerMessage = message.toLowerCase();
    const productTriggers = [
      'show', 'see', 'view', 'find', 'looking for',
      'yoga mat', 'fitness', 'exercise', 'meditation',
      'resistance band', 'foam roller', 'yoga block'
    ];
    
    return productTriggers.some(trigger => lowerMessage.includes(trigger));
  }
  
  /**
   * Extract search query from user message
   */
  extractSearchQuery(message: string): string {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('yoga mat')) return 'yoga mat';
    if (lowerMessage.includes('yoga')) return 'yoga';
    if (lowerMessage.includes('fitness')) return 'fitness';
    if (lowerMessage.includes('meditation')) return 'meditation';
    if (lowerMessage.includes('resistance')) return 'resistance';
    if (lowerMessage.includes('foam roller')) return 'foam roller';
    if (lowerMessage.includes('balance ball')) return 'balance ball';
    
    // Extract keywords after common phrases
    if (lowerMessage.includes('looking for')) {
      return lowerMessage.split('looking for')[1].trim();
    }
    if (lowerMessage.includes('show me')) {
      return lowerMessage.split('show me')[1].trim();
    }
    if (lowerMessage.includes('find')) {
      return lowerMessage.split('find')[1].trim();
    }
    
    return 'yoga'; // Default category
  }
  
  /**
   * Determine if we should trigger email capture
   */
  shouldTriggerEmailCapture(messageCount: number, message: string): boolean {
    const lowerMessage = message.toLowerCase();
    
    // Trigger on 3rd message or if user asks about discount
    const discountKeywords = ['discount', 'coupon', 'promo', 'deal', 'save'];
    const asksAboutDiscount = discountKeywords.some(keyword => lowerMessage.includes(keyword));
    
    return messageCount >= 3 || asksAboutDiscount;
  }
  
  /**
   * Mock function calling (simulates OpenAI function calling)
   */
  async callFunction(functionName: string, params: any): Promise<any> {
    console.log(`[MockAI] Function called: ${functionName}`, params);
    
    switch (functionName) {
      case 'recommend_product':
        return this.mockRecommendProduct(params);
      
      case 'get_product_details':
        return this.mockGetProductDetails(params);
      
      case 'search_products':
        return this.mockSearchProducts(params);
      
      case 'trigger_email_capture':
        return {
          showEmailCapture: true,
          discountPercent: params.discountPercent || 15,
          message: "Enter your email to receive your discount code!"
        };
      
      default:
        return {
          success: false,
          message: `Unknown function: ${functionName}`
        };
    }
  }
  
  private async mockRecommendProduct(params: any) {
    const query = params.category || params.query || 'yoga';
    const productResults = await searchProducts(query);
    
    return {
      success: true,
      products: productResults.searchResults.items.slice(0, 3),
      message: `Found ${productResults.searchResults.totalResultCount} products`
    };
  }
  
  private async mockGetProductDetails(params: any) {
    const { productId } = params;
    // In real implementation, would fetch specific product
    return {
      success: true,
      productId,
      message: 'Product details retrieved'
    };
  }
  
  private async mockSearchProducts(params: any) {
    const { query } = params;
    const productResults = await searchProducts(query);
    
    return {
      success: true,
      products: productResults.searchResults.items,
      totalCount: productResults.searchResults.totalResultCount
    };
  }
}

// Export singleton instance
export const mockAI = new MockAIService();
