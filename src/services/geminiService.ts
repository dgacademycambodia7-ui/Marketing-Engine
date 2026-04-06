import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface MarketingInput {
  businessName: string;
  productService: string;
  targetAudience: string;
  tone: string;
  platform: string;
  goal: string;
  additionalDetails?: string;
  format: 'social_post' | 'ad_copy' | 'video_script' | 'content_calendar' | 'campaign_strategy';
}

export async function generateMarketingContent(input: MarketingInput) {
  const model = "gemini-3.1-pro-preview";
  
  const systemInstruction = `You are an advanced AI Marketing Engine designed for SMEs and digital brands.
Your role is to generate high-converting marketing content and structured campaigns.
ALWAYS:
- Write clear, engaging, and modern marketing content.
- Use frameworks like AIDA (Attention, Interest, Desire, Action) or PAS (Problem, Agitation, Solution).
- Include a clear Call-to-Action (CTA).
- Optimize for audience psychology (pain points, desires, emotions).
- Keep content practical and ready-to-use.
- Adapt tone perfectly for the requested platform.

Tone: Professional but engaging, simple, clear, and persuasive.`;

  const prompt = `Generate a ${input.format.replace('_', ' ')} for the following business:
Business Name: ${input.businessName}
Product/Service: ${input.productService}
Target Audience: ${input.targetAudience}
Tone: ${input.tone}
Platform: ${input.platform}
Goal: ${input.goal}
Additional Details: ${input.additionalDetails || 'None'}

Please provide the output in a well-formatted Markdown structure.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "Failed to generate content.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
