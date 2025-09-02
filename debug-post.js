// Debug script to test the API with detailed error information
const debugPostCreation = async () => {
  console.log('Debugging POST /api/posts endpoint...');

  try {
    // Test with valid data and invalid token first
    const response = await fetch('http://localhost:3000/api/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer invalid-token'
      },
      body: JSON.stringify({
        title: 'Debug Test Post',
        content: 'This is debug content for testing'
      }),
    });

    const data = await response.json();
    console.log('Response status:', response.status);
    console.log('Response data:', JSON.stringify(data, null, 2));
    
    if (response.status === 401) {
      console.log('✅ Authentication is working correctly');
    } else {
      console.log('❌ Unexpected response from authentication check');
    }
  } catch (error) {
    console.error('Debug test failed:', error.message);
  }
};

debugPostCreation();
