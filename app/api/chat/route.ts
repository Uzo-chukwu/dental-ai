import { NextRequest, NextResponse } from 'next/server';
import { storeDentalChatOn0G } from '../../../lib/ogStorage';

// Helper function to interact with OpenAI API
async function getDentalAIResponse(question: string): Promise<string> {
  // Using environment variable for OpenAI API key
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    throw new Error('OpenAI API key not configured');
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a professional dental health assistant. Provide accurate, helpful, and concise answers to dental health questions. Be informative but also advise when someone should consult a dentist for proper diagnosis.'
          },
          {
            role: 'user',
            content: question
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    // Return a fallback response in case of API failure
    return `I'm sorry, I couldn't process your question at the moment. Here's some general dental advice: Maintain good oral hygiene by brushing twice daily, flossing regularly, and visiting your dentist for routine checkups. For specific concerns, please consult with a qualified dentist.`;
  }
}

export async function POST(request: NextRequest) {
  try {
    const { question, wallet } = await request.json();

    if (!question || !wallet) {
      return NextResponse.json(
        { error: 'Missing required fields: question and wallet' },
        { status: 400 }
      );
    }

    // Get AI response
    const aiResponse = await getDentalAIResponse(question);

    // Prepare data for storage
    const dataToStore = {
      prompt: question,
      response: aiResponse,
      wallet,
      timestamp: Math.floor(Date.now() / 1000) // Unix timestamp
    };

    // Store the interaction on 0G Storage
    const storageHash = await storeDentalChatOn0G(dataToStore);

    // Return the response with storage hash
    return NextResponse.json({
      response: aiResponse,
      storageHash
    });
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: error.message || 'Internal server error' 
      },
      { status: 500 }
    );
  }
}