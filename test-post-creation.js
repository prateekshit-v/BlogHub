// Test script to verify post creation API
const testPostCreation = async () => {
  console.log('Testing POST /api/posts endpoint...');

  try {
    // Test with valid data
    const response = await fetch('http://localhost:3000/api/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer test-token' // This will fail auth but should show the auth check is working
      },
      body: JSON.stringify({
        title: 'Test Post Title',
        content: 'This is test content for the post'
      }),
    });

    const data = await response.json();
    console.log('Response status:', response.status);
    console.log('Response data:', data);
    
    if (response.status === 401) {
      console.log('✅ Authentication check is working - API correctly rejected unauthorized request');
    } else if (response.status === 201) {
      console.log('✅ Post created successfully:', data);
    } else {
      console.log('❌ Unexpected response:', data);
    }
  } catch (error) {
    console.error('Test failed:', error.message);
  }
};

testPostCreation();
