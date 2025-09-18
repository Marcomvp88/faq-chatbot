import OpenAI from "openai";

// Create an OpenAI client using your API key from .env.local
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// This handles POST requests to /api/chat
export async function POST(req) {
  try {
    const { message } = await req.json();

    // Send message to GPT
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // fast + cheap
      messages: [
        { role: "system", content: "You are a helpful chatbot assistant." },
        { role: "user", content: message },
      ],
    });

    // Get GPT's reply
    const answer = completion.choices[0].message.content;

    return new Response(JSON.stringify({ answer }), { status: 200 });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(JSON.stringify({ error: "Something went wrong." }), {
      status: 500,
    });
  }
}
