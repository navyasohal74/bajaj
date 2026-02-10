/**
 * AI Integration Module
 * Supports Google Gemini API
 * Chitkara University Qualifier 1
 */

const axios = require('axios');

/**
 * Get single-word AI response using Google Gemini API
 * @param {string} question - User's question
 * @param {string} apiKey - Gemini API key
 * @returns {Promise<string>} - Single-word answer
 */
async function getAIResponse(question, apiKey) {
  if (!apiKey) {
    throw new Error('AI API key not configured');
  }

  try {
    const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;
    
    const prompt = `Answer the following question with ONLY ONE WORD. No explanations, no punctuation, just a single word answer.

Question: ${question}

Answer (one word only):`;

    const response = await axios.post(
      GEMINI_API_URL,
      {
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 10,
          topP: 1,
          topK: 32
        }
      },
      {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 10000 // 10 seconds timeout
      }
    );

    // Extract the response text
    const aiText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!aiText) {
      throw new Error('Invalid AI response format');
    }

    // Clean and extract single word
    const singleWord = aiText.trim().split(/\s+/)[0].replace(/[^a-zA-Z0-9]/g, '');
    
    return singleWord || 'Unknown';

  } catch (error) {
    console.error('AI API Error:', error.message);
    
    // Handle specific error cases
    if (error.response) {
      if (error.response.status === 401) {
        throw new Error('Invalid AI API key');
      } else if (error.response.status === 429) {
        throw new Error('AI API rate limit exceeded');
      } else {
        throw new Error(`AI API error: ${error.response.status}`);
      }
    } else if (error.code === 'ECONNABORTED') {
      throw new Error('AI API request timeout');
    } else {
      throw new Error('Failed to get AI response');
    }
  }
}

/**
 * Fallback AI response (for testing without API key)
 * @param {string} question - User's question
 * @returns {string} - Mock single-word answer
 */
function getMockAIResponse(question) {
  const lowerQuestion = question.toLowerCase();
  
  // Simple keyword-based mock responses
  if (lowerQuestion.includes('machine learning') || lowerQuestion.includes('ml')) {
    return 'Learning';
  } else if (lowerQuestion.includes('artificial intelligence') || lowerQuestion.includes('ai')) {
    return 'Intelligence';
  } else if (lowerQuestion.includes('python') || lowerQuestion.includes('programming')) {
    return 'Language';
  } else if (lowerQuestion.includes('what') || lowerQuestion.includes('define')) {
    return 'Concept';
  } else {
    return 'Unknown';
  }
}

module.exports = {
  getAIResponse,
  getMockAIResponse
};
