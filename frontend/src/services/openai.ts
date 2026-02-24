const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY || '';

export async function sendMessageToOpenAI(userMessage: string): Promise<string> {
  if (!OPENAI_API_KEY) {
    throw new Error(
      'OpenAI API key is not configured. To fix this:\n\n' +
      '1. Get your API key from https://platform.openai.com/api-keys\n' +
      '2. Create a .env file in the frontend directory (copy from .env.example)\n' +
      '3. Add: VITE_OPENAI_API_KEY=your_actual_api_key\n' +
      '4. Restart your development server\n\n' +
      'For production, set VITE_OPENAI_API_KEY in your deployment environment.'
    );
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content:
              'You are a helpful, friendly AI assistant. Provide clear, concise, and accurate responses. Be conversational and engaging.',
          },
          {
            role: 'user',
            content: userMessage,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'Sorry, I could not generate a response.';
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to communicate with OpenAI API');
  }
}
