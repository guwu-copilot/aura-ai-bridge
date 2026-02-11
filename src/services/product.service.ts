import { ProductItem, SearchResultData } from '../types/index.js';
import { normalizeQuery, extractKeywords, formatPrice } from '../utils/helpers.js';

const OHLALAS_API_URL = process.env.OHLALAS_API_URL || 'http://localhost:4000';

/**
 * Fetch products from ohlalas-api
 */
async function fetchProductsFromAPI(query?: string): Promise<any[]> {
  try {
    const url = query 
      ? `${OHLALAS_API_URL}/api/products/search?q=${encodeURIComponent(query)}`
      : `${OHLALAS_API_URL}/api/products`;
    
    console.log(`[Product Service] Fetching from: ${url}`);
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.success) {
      return data.products || [];
    }
    
    return [];
  } catch (error) {
    console.error('[Product Service] Failed to fetch products:', error);
    return [];
  }
}

/**
 * Convert ohlalas-api product to ProductItem format
 */
function convertToProductItem(product: any): ProductItem {
  const images = Array.isArray(product.images) ? product.images : [];
  const price = typeof product.price === 'string' ? parseFloat(product.price) : product.price;
  
  return {
    skuNumber: product.id,
    productName: product.name,
    itemPrice: formatPrice(price),
    largeImageUrl: images[0] || 'https://via.placeholder.com/300x300?text=No+Image',
    overallRating: product.rating || 0,
    commentCount: product.reviewCount || 0,
    asin: product.asin,
    amazonUrl: product.amazonUrl,
    primeEligible: product.primeEligible,
    category: product.category,
    description: product.description,
  };
}

/**
 * Search for products based on query
 */
export async function searchProducts(query: string, filters?: any[]): Promise<SearchResultData> {
  const normalizedQuery = normalizeQuery(query);
  
  // Fetch products from ohlalas-api
  const apiProducts = await fetchProductsFromAPI(normalizedQuery);
  
  // Convert to ProductItem format
  const items = apiProducts.map(convertToProductItem);
  
  return {
    code: 200,
    message: 'Success',
    searchResults: {
      itemIds: items.map(p => p.skuNumber),
      items,
      totalResultCount: items.length,
    },
  };
}

/**
 * Get suggested queries based on the current query
 */
export function getSuggestedQueries(query: string): string[] {
  const normalizedQuery = normalizeQuery(query);
  
  if (normalizedQuery.includes('yarn')) {
    return ['Wool yarn', 'Cotton yarn', 'Chunky yarn', 'Acrylic yarn'];
  }
  
  if (normalizedQuery.includes('paint')) {
    return ['Acrylic paint', 'Oil paint', 'Watercolor paint', 'Paint brushes'];
  }
  
  if (normalizedQuery.includes('canvas')) {
    return ['Stretched canvas', 'Canvas panels', 'Canvas boards', 'Large canvas'];
  }
  
  // Default suggestions
  return ['Craft supplies', 'Art supplies', 'DIY kits', 'Home decor'];
}

/**
 * Get guided selling questions based on query
 */
export function getGuidedSellingQuestion(query: string): { question: string; suggestedAnswers: any[] } | null {
  const normalizedQuery = normalizeQuery(query);
  
  if (normalizedQuery.includes('yarn')) {
    return {
      question: 'What type of yarn are you looking for?',
      suggestedAnswers: [
        { productAttributeValue: { name: 'Type', value: 'Wool' } },
        { productAttributeValue: { name: 'Type', value: 'Cotton' } },
        { productAttributeValue: { name: 'Type', value: 'Acrylic' } },
        { productAttributeValue: { name: 'Type', value: 'Blend' } },
      ],
    };
  }
  
  return null;
}
