const axios = require('axios');

async function Log(stack, level, packageName, message) {
  const formattedMessage = message.length > 48 ? message.substring(0, 45) + "..." : message;

  const payload = {
    stack: stack.toLowerCase(),
    level: level.toLowerCase(),
    package: packageName.toLowerCase(),
    message: formattedMessage
  };

  
  const rawToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ0aGF0YXlhc3dhbnRoQGdtYWlsLmNvbSIsImV4cCI6MTc4MTY4MjY2MSwiaWF0IjoxNzgxNjgxNzYxLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiOGFlNWFmMzYtZGEyZS00YWJhLWE2OGQtZjJhNjIzNjM5ZWIxIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidGhhdGEueWFzd2FudGgiLCJzdWIiOiJiMmZiY2I3My0zMTNmLTRiMmQtODJjNC03YTZkZmIxMDE2OWYifSwiZW1haWwiOiJ0aGF0YXlhc3dhbnRoQGdtYWlsLmNvbSIsIm5hbWUiOiJ0aGF0YS55YXN3YW50aCIsInJvbGxObyI6InZ0dTI0ODIzIiwiYWNjZXNzQ29kZSI6Imp1RnBodiIsImNsaWVudElEIjoiYjJmYmNiNzMtMzEzZi00YjJkLTgyYzQtN2E2ZGZiMTAxNjlmIiwiY2xpZW50U2VjcmV0Ijoic2VzQnZ1bXpod2RHeENUQSJ9.nJPqgu8C9ClhcADr4tNblZ0GyVz50qHN3gziPYJ8zk4";

  try {
    const response = await axios.post('http://4.224.186.213/evaluation-service/logs', payload, {
      headers: {
        'Authorization': `Bearer ${rawToken.trim()}`
      }
    });
    console.log(`Log sent successfully. LogID: ${response.data.logID}`);
    return response.data;
  } catch (error) {
    console.error('Logger Error:', error.response ? error.response.data : error.message);
  }
}

module.exports = { Log };
