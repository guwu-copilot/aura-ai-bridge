// Simple test script for the chat API
// Run with: node test-api.js

const API_URL = 'http://localhost:3001/api/chat';

const testCases = [
  {
    name: 'Product Search - Yarn',
    request: {
      query: 'Show me red yarn',
      conversationId: null,
      visitorId: 'test_visitor_123',
    },
    expectedIntent: 'search',
  },
  {
    name: 'Product Search - Paint',
    request: {
      query: 'I need acrylic paint',
      conversationId: null,
      visitorId: 'test_visitor_123',
    },
    expectedIntent: 'search',
  },
  {
    name: 'Support Query',
    request: {
      query: 'How do I track my order?',
      conversationId: null,
      visitorId: 'test_visitor_123',
    },
    expectedIntent: 'support',
  },
  {
    name: 'Irrelevant Query',
    request: {
      query: "What's the weather today?",
      conversationId: null,
      visitorId: 'test_visitor_123',
    },
    expectedIntent: 'irrelevant',
  },
];

async function runTest(testCase) {
  console.log(`\n🧪 Testing: ${testCase.name}`);
  console.log(`   Query: "${testCase.request.query}"`);
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testCase.request),
    });
    
    if (!response.ok) {
      console.error(`   ❌ HTTP ${response.status}: ${response.statusText}`);
      return false;
    }
    
    const data = await response.json();
    
    // Check intent
    if (data.intentType === testCase.expectedIntent) {
      console.log(`   ✅ Intent: ${data.intentType}`);
    } else {
      console.log(`   ⚠️  Intent: ${data.intentType} (expected: ${testCase.expectedIntent})`);
    }
    
    // Show response details
    if (data.textResponse) {
      console.log(`   💬 Response: ${data.textResponse.substring(0, 60)}...`);
    }
    
    if (data.searchResults) {
      const resultCount = Object.values(data.searchResults).reduce(
        (sum, result) => sum + result.searchResults.items.length,
        0
      );
      console.log(`   📦 Products: ${resultCount} items`);
    }
    
    if (data.suggestedQueries && data.suggestedQueries.length > 0) {
      console.log(`   💡 Suggestions: ${data.suggestedQueries.join(', ')}`);
    }
    
    console.log(`   🔑 Conversation ID: ${data.conversationId}`);
    
    return true;
    
  } catch (error) {
    console.error(`   ❌ Error: ${error.message}`);
    return false;
  }
}

async function runAllTests() {
  console.log('='.repeat(60));
  console.log('🚀 Aura AI Bridge API Test Suite');
  console.log('='.repeat(60));
  console.log(`\n🌐 Testing endpoint: ${API_URL}`);
  
  // Test health endpoint first
  console.log('\n🏥 Health Check...');
  try {
    const healthResponse = await fetch('http://localhost:3001/api/health');
    if (healthResponse.ok) {
      const health = await healthResponse.json();
      console.log('   ✅ Server is healthy');
      console.log(`   ⏰ Timestamp: ${health.timestamp}`);
    } else {
      console.error('   ❌ Health check failed');
      return;
    }
  } catch (error) {
    console.error('   ❌ Cannot connect to server. Is it running?');
    console.error('   💡 Run: npm run dev');
    return;
  }
  
  // Run test cases
  let passed = 0;
  let failed = 0;
  
  for (const testCase of testCases) {
    const result = await runTest(testCase);
    if (result) passed++;
    else failed++;
  }
  
  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('📊 Test Summary');
  console.log('='.repeat(60));
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(`📝 Total:  ${testCases.length}`);
  console.log('='.repeat(60));
}

// Run tests
runAllTests().catch(console.error);
