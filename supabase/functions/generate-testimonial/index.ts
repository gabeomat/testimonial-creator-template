import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface TestimonialRequest {
  question1: string;
  question2: string;
  question3: string;
  question4: string;
  question5: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { question1, question2, question3, question4, question5 }: TestimonialRequest = await req.json();

    const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
    if (!apiKey) {
      console.error("ANTHROPIC_API_KEY is not set in environment variables");
      return new Response(
        JSON.stringify({ error: "API key not configured. Please check your Bolt secrets." }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const prompt = `You are helping turn real, imperfect answers from a community member into a testimonial that sounds like something they’d casually write or say to a friend — not something crafted by marketing.

This is for Futureproof – The Evolution Lab, but the testimonial should never feel promotional. It should feel reflective, honest, and human.

What makes a testimonial feel real (use these as instincts, not a checklist):

A relatable starting point (confusion, hesitation, burnout, spinning, lurking, skepticism, etc.)

A clear shift — something changed in how they think, act, or show up (clarity, momentum, confidence, speed, focus)

A sense that real people are actually there (responses, conversations, building together, energy)

A subtle signal of who this is for / not for, without sounding like positioning copy

An emotional truth — something they didn’t expect to feel, or something that surprised them

Not all of these need equal weight. Prioritize what feels most true based on their answers.

Your task:

Using the responses below, write a short testimonial that sounds like the member wrote it naturally — as if they were reflecting out loud or typing quickly without overthinking.

Tone & Style Rules:

Write like a voice note transcript, not marketing copy

Use contractions, casual phrasing, and natural rhythm

It’s okay if sentences aren’t perfect

Light repetition is fine if it feels human

Avoid hype, buzzwords, or polished praise

Raw > impressive

Structure (loose, not rigid):

2–3 short paragraphs

Natural flow — ideas can overlap or blend

Under 800 characters total

Opening:

Choose an opening that fits their actual voice, such as:

A casual admission (“Honestly, I was…”)

A comparison (“I’ve been in a lot of communities, but…”)

A realization (“I didn’t realize how stuck I was until…”)

A simple reflection (“This community helped me…”)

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

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-5-20250929",
        max_tokens: 1024,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("Anthropic API error:", error);
      console.error("Status:", response.status);
      return new Response(
        JSON.stringify({
          error: `Anthropic API error: ${response.status} - ${error.substring(0, 200)}`
        }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const data = await response.json();
    const testimonial = data.content[0].text;

    return new Response(
      JSON.stringify({ testimonial }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Failed to generate testimonial" }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});