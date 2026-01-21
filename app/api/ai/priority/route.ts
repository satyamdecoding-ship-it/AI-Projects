
import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body?.title || !body?.description) {
      return NextResponse.json(
        { priority: "" },
        { status: 400 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Classify task priority as High, Medium, or Low. Return ONLY one word.",
        },
        {
          role: "user",
          content: `Title: ${body.title}\nDescription: ${body.description}`,
        },
      ],
    });

    const priority =
      completion.choices?.[0]?.message?.content?.trim() || "";


    return NextResponse.json({ priority });
  } catch (error) {
    console.error("Priority API error:", error);

    
    return NextResponse.json(
      { priority: "" },
      { status: 500 }
    );
  }
}
