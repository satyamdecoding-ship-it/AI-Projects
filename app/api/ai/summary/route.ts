import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req:Request) {
    const {tasks} = await req.json();

  const text = tasks
  .map((t: any) => `${t.title} (${t.priority})`)
  .join("\n");

  const result = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Summarize tasks shortly." },
      { role: "user", content: text },
    ],
  });
  return NextResponse.json({
    summary: result.choices[0].message.content,
  });
}