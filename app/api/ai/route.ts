import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
})

export async function POST(req:Request) {
    const {title} = await req.json();

    if(!title){
        return NextResponse.json({error:"Title Required"},{status:404});
    }
    const result = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages:[
            { role: "system", content: "Generate a short task description." },
            { role: "user", content: title },
        ],
    });
    return NextResponse.json({
        description:result.choices[0].message.content,
    }); 
}




