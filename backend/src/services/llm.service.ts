import axios from "axios";

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_MODEL = process.env.GROQ_MODEL;

if (!GROQ_API_KEY || !GROQ_MODEL) {
  throw new Error("Groq API key or model missing");
}

export async function generateReply(
  history: { sender: string; text: string }[],
  userMessage: string
): Promise<string> {
  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: GROQ_MODEL,
        messages: [
          {
            role: "system",
            content:
              "You are a helpful customer support agent for a small e-commerce store."
          },
          ...history.map((h) => ({
            role: h.sender === "user" ? "user" : "assistant",
            content: h.text
          })),
          {
            role: "user",
            content: userMessage
          }
        ],
        temperature: 0.4
      },
      {
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return (
      response.data.choices[0].message.content ||
      "Sorry, no response generated."
    );
  } catch (err: any) {
    console.error("Groq LLM error:", err?.response?.data || err.message);
    return "Sorry, I’m having trouble responding right now.";
  }
}

