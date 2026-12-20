import { NextRequest, NextResponse } from 'next/server';
import { queryKnowledgeBase } from '@/data/aiKnowledge';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Invalid messages array provided.' },
        { status: 400 }
      );
    }

    // Get the most recent user message
    const latestMessage = messages[messages.length - 1];
    const userQuery = latestMessage.content || '';

    // Query structured knowledge base
    const { answer, followups } = queryKnowledgeBase(userQuery);

    return NextResponse.json({
      reply: answer,
      followups,
    });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      {
        reply:
          "Atharv AI is taking a quick coffee break ☕. You can explore Atharv's projects on the Projects page or drop him an email directly at vyats25@gmail.com.",
        followups: ['Tell me about his projects', 'What are his main skills?'],
      },
      { status: 200 }
    );
  }
}
