import { Router, Request, Response } from 'express';
import { getOrCreateSession, addMessageToSession } from '../services/session.service.js';
import { mockAI } from '../services/mock-ai.service.js';
import { searchProducts } from '../services/product.service.js';

const router = Router();

/**
 * POST /api/chat
 * Main chat endpoint - Using Mock AI for Phase 1
 */
router.post('/chat', async (req: Request, res: Response) => {
  try {
    const { message, sessionId, visitorId } = req.body;
    
    // Validate required fields
    if (!message || !visitorId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: message and visitorId',
      });
    }
    
    console.log(`[Chat] Message: "${message}" | Visitor: ${visitorId} | Session: ${sessionId || 'new'}`);
    
    // Get or create session
    const session = getOrCreateSession(sessionId, visitorId);
    
    // Add user message to session
    addMessageToSession(session.conversationId, 'user', message);
    
    // Get AI response using Mock AI
    const aiResponse = await mockAI.chat(message);
    
    // Check if we should show products
    const shouldShowProducts = mockAI.shouldShowProducts(message);
    let products = [];
    
    if (shouldShowProducts) {
      // Extract search query and fetch products
      const searchQuery = mockAI.extractSearchQuery(message);
      console.log(`[Products] Searching for: "${searchQuery}"`);
      
      const productResults = await searchProducts(searchQuery);
      products = productResults.searchResults.items || [];
      console.log(`[Products] Found: ${products.length} products`);
    }
    
    // Check if we should trigger email capture
    const messageCount = session.messages?.length || 0;
    const shouldCaptureEmail = mockAI.shouldTriggerEmailCapture(messageCount, message);
    
    // Add assistant response to session
    addMessageToSession(session.conversationId, 'assistant', aiResponse);
    
    // Build response
    const response = {
      success: true,
      message: aiResponse,
      showProducts: shouldShowProducts,
      products: products,
      showEmailCapture: shouldCaptureEmail,
      discountPercent: shouldCaptureEmail ? 15 : undefined,
      sessionId: session.conversationId,
    };
    
    console.log(`[Response] Products: ${products.length} | Email Capture: ${shouldCaptureEmail}`);
    
    res.json(response);
    
  } catch (error) {
    console.error('[Chat Error]', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
router.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

export default router;
