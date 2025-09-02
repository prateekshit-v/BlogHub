// Detailed debug script to capture the actual error from the API
const debugDetailed = async () => {
  console.log('Debugging POST /api/posts with detailed error capture...');

  try {
    // Use the same token that was shown in the browser console
    const token = 'eyJhbGciOiJIUzI1NiIsImtpZCI6IkVhVS9pOGpnQmVFTlpUM2YiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2RyZWljY2xrdXRyY2xmZXltdG1pLnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiI1YTU4MmM4OC0zMzJiLTQ5YTktYWUzYy1kZDkxNzgwNWY0OGMiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzU2MjgxMjc4LCJpYXQiOjE3NTYyNzc2NzgsImVtYWlsIjoicHJhdGVla3NoaXRqYWlzd2FsNzNAZ21haWwuY29tIiwicGhvbmUiOiIiLCJhcHBfbWV0YWRhdGEiOnsicHJvdmlkZXIiOiJlbWFpbCIsInByb3ZpZGVycyI6WyJlbWFpbCJdfSwidXNlcl9tZXRhZGF0YSI6eyJlbWFpbCI6InByYXRlZWtzaGl0amFpc3dhbDczQGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaG9uZV92ZXJpZmllZCI6ZmFsc2UsInN1YiI6IjVhNTgyYzg4LTMzMmItNDlhOS1hZTNjLWRkOTE3ODA1ZjQ4YyIsInVzZXJuYW1lIjoiUHJhdGVla3NoaXQgSmFpc3dhbCJ9LCJyb2xlIjoiYXV0aGVudGljYXRlZCIsImFhbCI6ImFhbDEiLCJhbXIiOlt7Im1ldGhvZCI6InBhc3N3b3JkIiwidGltZXN0YW1wIjoxNzU2Mjc3Njc4fV0sInNlc3Npb25faWQiOiJjMWQ2Nzc4Ni0yNzIxLTRiNzMtOTc5Ni00YWM5MmZhZDg2MWQiLCJpc19hbm9ueW1vdXMiOmZhbHNlfQ.8JtDm7IvOQVTlMN1h875k2Iao0uWbCMSd1x4-6dBBZk';
    
    const response = await fetch('http://localhost:3000/api/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        title: 'Debug Test Post',
        content: 'This is debug content for testing'
      }),
    });

    const responseText = await response.text();
    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries([...response.headers]));
    console.log('Response body:', responseText);
    
    try {
      const data = JSON.parse(responseText);
      console.log('Parsed JSON:', JSON.stringify(data, null, 2));
    } catch (parseError) {
      console.log('Response is not valid JSON:', responseText);
    }
    
  } catch (error) {
    console.error('Detailed debug failed:', error.message);
    console.error('Error stack:', error.stack);
  }
};

debugDetailed();
