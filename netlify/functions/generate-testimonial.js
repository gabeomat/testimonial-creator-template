const fetch = require('node-fetch');

exports.handler = async (event) => {
  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
      body: '',
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const { question1, question2, question3, question4, question5 } = JSON.parse(event.body);

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      console.error('ANTHROPIC_API_KEY is not set');
      return {
        statusCode: 500,
        headers: { 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: 'API key not configured' }),
      };
    }

    // ========================================
    // 🎯 CUSTOMIZATION REQUIRED
    // ========================================
    // Modify this prompt to match YOUR brand voice, tone, and testimonial style.
    // The current prompt is optimized for natural, conversational testimonials.

    const prompt = `You are helping turn real, imperfect answers into a testimonial that sounds like something they'd casually write or say to a friend — not something crafted by marketing.

The testimonial should never feel promotional. It should feel reflective, honest, and human.

What makes a testimonial feel real (use these as instincts, not a checklist):

A relatable starting point (confusion, hesitation, burnout, spinning, lurking, skepticism, etc.)

A clear shift — something changed in how they think, act, or show up (clarity, momentum, confidence, speed, focus)

A sense that real people are actually there (responses, conversations, building together, energy)

A subtle signal of who this is for / not for, without sounding like positioning copy

An emotional truth — something they didn't expect to feel, or something that surprised them

Not all of these need equal weight. Prioritize what feels most true based on their answers.

Your task:

Using the responses below, write a short testimonial that sounds like the member wrote it naturally — as if they were reflecting out loud or typing quickly without overthinking.

Tone & Style Rules:

Write like a voice note transcript, not marketing copy

Use contractions, casual phrasing, and natural rhythm

It's okay if sentences aren't perfect

Light repetition is fine if it feels human

Avoid hype, buzzwords, or polished praise

Raw > impressive

Structure (loose, not rigid):

2–3 short paragraphs

Natural flow — ideas can overlap or blend

Under 800 characters total

Opening:

Choose an opening that fits their actual voice, such as:

A casual admission ("Honestly, I was…")

A comparison ("I've been in a lot of communities, but…")

A realization ("I didn't realize how stuck I was until…")

A simple reflection ("This community helped me…")

Avoid formulaic openings. Do not start every testimonial the same way.

Critical Guidelines:

Use their exact phrases and language wherever possible

Do not restate the questions

Do not summarize — inhabit their voice

If something feels more important to them, give it more space

If something feels minor, it can be brief or implied

Member responses:

Before state: ${question1}
What shifted: ${question2}
Community experience: ${question3}
Key moment: ${question4}
Anything else: ${question5}

Write the testimonial now:`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-5-20250929',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Anthropic API error:', error);
      return {
        statusCode: 500,
        headers: { 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: `Anthropic API error: ${response.status}` }),
      };
    }

    const data = await response.json();
    const testimonial = data.content[0].text;

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ testimonial }),
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ error: error.message || 'Failed to generate testimonial' }),
    };
  }
};
