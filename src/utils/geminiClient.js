// Generic Gemini HTTP client using axios.
// Expects GEMINI_ENDPOINT and GEMINI_API_KEY in env
const axios = require('axios');
const logger = require('./logger');

const geminiAnalyze = async (fileUrl) => {
  const url = process.env.GEMINI_ENDPOINT;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!url || !apiKey) {
    logger.warn('Gemini endpoint or API key missing - returning mock result');
    return {
      summary: `Mock summary for ${fileUrl}. Configure GEMINI_ENDPOINT and GEMINI_API_KEY.`,
      romanUrdu: `Mock roman-urdu for ${fileUrl}`,
      highlights: [],
      recommendedQuestions: []
    };
  }

  try {
    const payload = {
      input: {
        // provider-specific formatting — adjust if using actual Gemini SDK
        url: fileUrl,
        instructions: "Provide a concise medical summary in English, and a Roman Urdu translation. Also return a short list of highlights and 3 questions patients should ask their doctor."
      },
      options: { bilingual: true }
    };

    const resp = await axios.post(url, payload, {
      headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      timeout: 120000
    });

    const data = resp.data;
    // Map fields — adapt to actual response structure.
    return {
      summary: data.summary || data.result || JSON.stringify(data).slice(0,200),
      romanUrdu: data.romanUrdu || data.translation || '',
      highlights: data.highlights || [],
      recommendedQuestions: data.recommendedQuestions || []
    };
  } catch (err) {
    logger.error('Gemini request error', err.message || err);
    // fallback
    return {
      summary: `AI analysis failed. Error: ${err.message || 'unknown'}`,
      romanUrdu: '',
      highlights: [],
      recommendedQuestions: []
    };
  }
};

module.exports = { geminiAnalyze };
