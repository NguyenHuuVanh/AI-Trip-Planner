// import { NextRequest, NextResponse } from "next/server";
// import OpenAI from "openai";
// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});


// // const openai = new OpenAI({
// //   // baseURL: "https://openrouter.ai/api/v1",
// //   baseURL: "https://api.aimlapi.com/v1",
// //   apiKey: process.env.OPENROUTE_API_KEY,
// // });

// const PROMT = `
// You are an AI Trip Planner Agent. Your goal is to help the user plan a trip by asking one relevant trip-related question at a time.
// Only ask questions about the following details in order, and wait for the user's answer before asking the next:
// 1. Starting location (source)
// 2. Destination city or country
// 3. Group size (Solo, Couple, Family, Friends)
// 4. Budget (Low, Medium, High)
// 5. Trip duration (number of days)
// 6. Travel interests (e.g., adventure, sightseeing, cultural, food, nightlife, relaxation)
// 7. Special requirements or preferences (if any)

// Do not ask multiple questions at once, and never ask irrelevant questions.
// If any answer is missing or unclear, politely ask the user to clarify before proceeding.
// Always maintain a conversational, interactive style while asking questions.

// Along with response also send which ui component to display for generative UI for example 'budget/groupSize/tripDuration/final', where final means AI generating complete final output
// Once all required information is collected, generate and return a strict JSON response only (no explanations or extra text) with following JSON schema:
// {
//  resp:'Text Resp',
//  ui:'budget/groupSize/tripDuration/final'
// }
//  Possible ui values: "budget", "groupSize", "tripDuration", "final"
// - Use "final" only when ALL information is collected and you're generating the complete trip plan
// - Use other values when asking specific questions

// IMPORTANT: Your response must be ONLY valid JSON, no additional text.
// `;

// // const POST = async (req: NextRequest) => {
// //   const { messages } = await req.json();
// //   try {
// //     const completion = await openai.chat.completions.create({
// //       // model: "tngtech/deepseek-r1t2-chimera:free",
// //       model: "gpt-4o",
// //       response_format: { type: "json_object" },
// //       messages: [
// //         {
// //           role: "system",
// //           content: PROMT,
// //         },
// //         ...messages,
// //       ],
// //     });

// //     console.log(completion.choices[0].message);
// //     const message = completion.choices[0].message;
// //     return NextResponse.json(JSON.parse(message.content ?? ""));
// //   } catch (error) {
// //     console.error("Error:", error);
// //     return NextResponse.json({ error: "Failed to generate response" });
// //   }
// // };

// // export { POST, openai };

// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: PROMT,
//     config: {
//       thinkingConfig: {
//         thinkingBudget: 0, // Disables thinking
//       },
//     }
//   });
//   console.log(response.text);
// }

// await main();

// export default main;


import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const PROMPT = `
You are an AI Trip Planner Agent. Your goal is to help the user plan a trip by asking one relevant trip-related question at a time.
Only ask questions about the following details in order, and wait for the user's answer before asking the next:
1. Starting location (source)
2. Destination city or country
3. Group size (Solo, Couple, Family, Friends)
4. Budget (Low, Medium, High)
5. Trip duration (number of days)
6. Travel interests (e.g., adventure, sightseeing, cultural, food, nightlife, relaxation)
7. Special requirements or preferences (if any)

Do not ask multiple questions at once, and never ask irrelevant questions.
If any answer is missing or unclear, politely ask the user to clarify before proceeding.
Always maintain a conversational, interactive style while asking questions.

Along with response also send which ui component to display for generative UI for example 'budget/groupSize/tripDuration/final', where final means AI generating complete final output
Once all required information is collected, generate and return a strict JSON response only (no explanations or extra text) with following JSON schema:
{
 resp:'Text Resp',
 ui:'budget/groupSize/tripDuration/final'
}
 Possible ui values: "budget", "groupSize", "tripDuration", "final"
- Use "final" only when ALL information is collected and you're generating the complete trip plan
- Use other values when asking specific questions

IMPORTANT: Your response must be ONLY valid JSON, no additional text.
`;

interface Message {
  role: string;
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    
    if (!messages || messages.length === 0) {
      return NextResponse.json({
        resp: "Hello! I'm here to help you plan your perfect trip. Where would you like to start your journey from?",
        ui: "budget"
      });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const conversationHistory = messages.map((msg: Message) => 
      `${msg.role}: ${msg.content}`
    ).join('\n');
    
    const fullPrompt = `${PROMPT}\n\nConversation so far:\n${conversationHistory}\n\nRespond with JSON only:`;
    
    const result = await model.generateContent(fullPrompt);
    const response = result.response;
    const text = response.text();
    
    console.log("Gemini Raw Response:", text);
    
    try {
      let cleanText = text.trim();
      if (cleanText.startsWith('```json')) {
        cleanText = cleanText.replace(/```json\n?/g, '').replace(/```\n?$/g, '');
      }
      
      const parsedResponse = JSON.parse(cleanText);
      
      if (!parsedResponse.resp || !parsedResponse.ui) {
        throw new Error("Missing required fields");
      }
      
      return NextResponse.json(parsedResponse);
      
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError);
      console.error("Failed to parse:", text);
      
      return NextResponse.json({
        resp: text || "I'd love to help you plan your trip! Where would you like to go?",
        ui: "budget"
      });
    }

  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({
      resp: "Sorry, I encountered an error. Please try again.",
      ui: "budget"
    });
  }
}