const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const SYSTEM_PROMPT =
  'You are a simple, helpful assistant for a web MVP. Keep answers clear, concise, and friendly.';

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ error: 'Missing OPENAI_API_KEY on server.' });
  }

  const prompt = req.body?.prompt?.trim();
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required.' });
  }

  try {
    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
      input: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt }
      ]
    });

    return res.status(200).json({
      ok: true,
      outputText: response.output_text || ''
    });
  } catch (error) {
    console.error('OpenAI API error:', error);

    return res.status(500).json({
      error: 'Failed to generate response from OpenAI.'
    });
  }
};
