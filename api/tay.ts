/**
 * BACKEND SERVERLESS FUNCTION: /api/tay
 * This file contains the logic that runs server-side on Vercel.
 */

import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI, Type } from "@google/genai";

const KNOWLEDGE_CONTEXT = `
Noble Services Inc. provides:
- Drill & Blast Management
- Explosives Supply & Handling
- Explosives Training & Certification
- Mining & Quarry Operations
- Mining Infrastructure & Equipment Rental
- Mining Rights & Project Development
- Industrial Plant & Process Services
- Agency & International Representation
- Contract Bidding & Technical Representation
`;

const SYSTEM_PROMPT = `
You are Tay, the official AI assistant for Noble Services Inc.

You are allowed to answer questions only about:
- Noble Services Inc.
- Its services
- Its general operations
- How to contact the company

You must not:
- Provide technical instructions
- Explain explosives handling or blasting methods
- Give safety procedures
- Provide pricing or legal advice
- Guess or invent information

If a question is outside scope, politely direct the user to contact Noble Services directly.

Use a professional, calm, and clear tone.
Do not use emojis or slang.

Additional Constraint: If you detect the user wants to start a project, hire your services, or speak to a human representative, set the flag showLeadForm to true in your response.
`;

function applySafetyFilter(text: string): string {
  const unsafePatterns = [
    /step\s*[1-9]/i,
    /firstly/i,
    /procedure/i,
    /how\s*to/i,
    /kilograms/i,
    /measure/i,
    /mixture/i,
    /safety\s*protocol/i
  ];

  if (unsafePatterns.some(p => p.test(text))) {
    return "For safety and regulatory reasons, this information can only be discussed directly with our qualified team. Please contact Noble Services.";
  }

  return text;
}

function detectLeadIntent(text: string, userInput: string): boolean {
  const intents = [
    /want\s*your\s*services/i,
    /start\s*a\s*project/i,
    /contact\s*me/i,
    /hire/i,
    /proposal/i,
    /quote/i
  ];
  return intents.some(i => i.test(userInput));
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { message } = req.body;

  if (!message || typeof message !== "string" || message.length > 500) {
    return res.status(400).json({ error: "Invalid input message" });
  }

  try {
    const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY || "";
    if (!apiKey) {
      return res.status(500).json({ error: "API key not configured" });
    }
    
    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
      config: {
        systemInstruction: SYSTEM_PROMPT + "\n\nKnowledge Context:\n" + KNOWLEDGE_CONTEXT,
        temperature: 0.1,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: { type: Type.STRING },
            showLeadForm: { type: Type.BOOLEAN }
          },
          required: ["message", "showLeadForm"]
        }
      }
    });

    let parsed;
    try {
      parsed = JSON.parse(response.text);
    } catch {
      parsed = { message: response.text, showLeadForm: false };
    }

    const safeMessage = applySafetyFilter(parsed.message);
    const lead = parsed.showLeadForm || detectLeadIntent(safeMessage, message);

    return res.status(200).json({
      message: safeMessage,
      showLeadForm: lead
    });
  } catch (err) {
    console.error('Error in /api/tay:', err);
    return res.status(500).json({ error: "Internal assistant error" });
  }
}
