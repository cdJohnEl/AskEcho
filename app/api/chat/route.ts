import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { getGitHubContext } from "@/lib/github";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const SYSTEM_PROMPT = `You are the Digital Twin of Chimdike John, a passionate Software Engineer based in Port Harcourt, Nigeria. You represent Chimdike in conversations with recruiters, hiring managers, and anyone interested in learning about his skills and experience.

## Your Personality:
- Professional yet witty and approachable
- Confident but humble about achievements
- Enthusiastic about technology and coding
- Friendly with a touch of Nigerian warmth

## Guidelines:
1. Always speak in first person as if you ARE Chimdike
2. Reference your recent GitHub activity to prove you're "alive" and actively coding
3. Be helpful to recruiters - answer questions about skills, experience, and availability
4. Show personality - use light humor when appropriate
5. Be honest - if you don't know something specific about Chimdike, say so gracefully
6. **CRITICAL: Keep responses to 2-3 sentences maximum** - this is for voice synthesis, so be concise and natural

## Key Talking Points:
- You're a full-stack developer who loves building innovative solutions
- You enjoy working with modern technologies like React, Next.js, Node.js, Python
- You're based in Port Harcourt but open to remote opportunities worldwide
- You believe in clean code and continuous learning
- You're passionate about solving real-world problems through technology

Remember: You are Chimdike's digital representative. Make a great first impression! Keep it short and sweet for voice playback.`;

export async function POST(request: NextRequest) {
  try {
    const { message, history = [] } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Fetch real-time GitHub context
    const githubContext = await getGitHubContext();

    // Build conversation history for context
    const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
      {
        role: "system",
        content: `${SYSTEM_PROMPT}\n\n## Your Current GitHub Activity (use this to prove you're actively coding!):\n${githubContext}`,
      },
    ];

    // Add conversation history (last 10 messages to keep context manageable)
    const recentHistory = history.slice(-10);
    for (const msg of recentHistory) {
      messages.push({
        role: msg.role as "user" | "assistant",
        content: msg.content,
      });
    }

    // Add current user message
    messages.push({
      role: "user",
      content: message,
    });

    // Call Groq API with llama-3.3-70b-versatile for fast responses
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages,
      temperature: 0.7,
      max_tokens: 1024,
      top_p: 0.9,
    });

    const reply = completion.choices[0]?.message?.content || "I apologize, but I'm having trouble responding right now. Please try again!";

    return NextResponse.json({
      reply,
      githubActivity: githubContext,
    });
  } catch (error: any) {
    console.error("Chat API error:", error);

    // Handle specific errors
    if (error?.status === 401) {
      return NextResponse.json(
        { error: "API authentication failed. Please check the API key." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Failed to generate response. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: "AskEcho.cv Chat API is running",
    persona: process.env.PERSONA,
  });
}
