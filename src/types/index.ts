// ============================================================================
// API REQUEST/RESPONSE TYPES (matching Aura-Chat contract)
// ============================================================================

export type IntentType = 'irrelevant' | 'support' | 'search' | 'product' | 'refinement';

export interface ChatApiRequest {
  query: string;
  conversationId: string | null;
  visitorId: string;
  userId?: string;
  homeStoreId?: string;
  michaelsStoreId?: string;
  guidedSelling?: {
    selectedFilters: Array<{
      productAttributeValue: {
        name: string;
        value: string;
      };
    }>;
  };
}

export interface ProductItem {
  id?: string;
  skuNumber: string;
  masterSku?: string;
  productName: string;
  itemPrice?: string;
  largeImageUrl?: string;
  overallRating?: number;
  commentCount?: number;
  variantCountMap?: string;
}

export interface SearchResultData {
  code: number;
  message: string;
  searchResults: {
    itemIds: string[];
    items: ProductItem[];
    totalResultCount: number;
  };
  attributionToken?: string;
}

export interface ChatApiResponse {
  intentType: IntentType;
  conversationId: string;
  textResponse?: string;
  searchResults?: Record<string, SearchResultData>;
  followupQuestion?: string;
  suggestedQueries?: string[];
  followUpQuestions?: string[];
  redirection?: {
    pageName: string;
    destinationLink: string;
  };
  showStartNewChat: boolean;
  guidedSelling?: {
    question: string;
    suggestedAnswers: Array<{
      productAttributeValue: {
        name: string;
        value: string;
      };
    }>;
  };
}

// ============================================================================
// INTERNAL TYPES
// ============================================================================

export interface ConversationSession {
  conversationId: string;
  visitorId: string;
  userId?: string;
  messages: ConversationMessage[];
  createdAt: number;
  lastActivityAt: number;
}

export interface ConversationMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}

export interface IntentAnalysis {
  intentType: IntentType;
  confidence: number;
  keywords: string[];
  isProductSearch: boolean;
}
