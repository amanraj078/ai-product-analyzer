import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function analyzePRD(prdText, productType) {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
        You are an expert product strategist.
        Analyze the following Product Requirements Document (PRD) for a ${productType}.
        Provide output in this JSON format:
        {
            "prioritization_score": number (0-100),
            "risks": [list of 3 risks],
            "market_fit": short paragraph,
            "next_step": one actionable suggestion
        }
        PRD: ${prdText}
    `;

    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();

        // Try to parse structured JSON safely
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        } else {
            return { error: "Invalid response format", raw: text };
        }
    } catch (error) {
        console.error("Gemini API error:", error);
        return { error: "Failed to analyze PRD" };
    }
}
