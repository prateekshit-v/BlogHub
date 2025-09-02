const testAPI = async () => {
  console.log('Testing GET /api/posts...');

  try {
    const response = await fetch('http://localhost:3000/api/posts');
    const data = await response.json();
    console.log('GET Response:', data);
  } catch (error) {
    console.error('GET Test failed:', error.message);
  }

  console.log('\nTesting POST /api/posts...');

  try {
    const response = await fetch('http://localhost:3000/api/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'Test Post',
        content: 'This is a test post content',
        author: 'Test Author',
      }),
    });

    const data = await response.json();
    console.log('POST Response:', data);
  } catch (error) {
    console.error('POST Test failed:', error.message);
  }
};

testAPI();
