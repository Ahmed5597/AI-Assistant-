import { GoogleGenAI, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function POST(req: NextRequest) {
  try {
    const { objective, screenContent } = await req.json();

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          text: `You are an Autonomous AI Operator. Your task is to plan steps for a user objective based on the current screen state.
          
          User Objective: ${objective}
          Current Screen: ${JSON.stringify(screenContent)}

          Break down the task into logical automation steps (maximum 5).
          Respond in JSON format with a "steps" array. Each step should have "id", "description", and "status" (initially 'PENDING').`
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  description: { type: Type.STRING },
                  status: { type: Type.STRING }
                },
                required: ["id", "description", "status"]
              }
            }
          },
          required: ["steps"]
        }
      }
    });

    const data = JSON.parse(response.text || '{"steps": []}');
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Operator Planning Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
