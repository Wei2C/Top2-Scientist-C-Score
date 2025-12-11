import { GoogleGenAI } from "@google/genai";
import { CalculationResult, CalculationMode, MetricValues } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeScore = async (
  metrics: MetricValues,
  result: CalculationResult,
  mode: CalculationMode
): Promise<string> => {
  try {
    const ai = getClient();
    
    const prompt = `
      You are an expert in bibliometrics and scientific impact analysis, specifically familiar with the Stanford/Elsevier Top 2% Scientist ranking methodology (Composite Score or c-score).

      Please analyze the following scientist's profile based on the provided data.
      
      **Context:**
      - Mode: ${mode === CalculationMode.CAREER ? 'Career-long Impact' : 'Single Year Impact (2025 Data)'}
      - Calculated C-Score: ${result.totalScore.toFixed(9)}
      
      **Detailed Metrics:**
      ${Object.entries(result.terms).map(([key, term]) => `
      - ${term.label} (${term.description}):
        - Raw Value: ${metrics[key as keyof MetricValues]}
        - Contribution to Score: ${term.score.toFixed(9)} (out of approx 1.0 max)
      `).join('')}

      **Instructions:**
      1. Briefly interpret the C-Score. Is it balanced?
      2. Identify the strongest impact indicator (e.g., is the researcher driving impact as a lead author (NCSFi/NCSFLi) or through collaboration (NCi/Hi)?).
      3. Point out any disparities (e.g., high citations but low H-index, or high total citations but low single/first author citations).
      4. Provide 2-3 specific, actionable tips on how to improve this score in the future based on the math of the c-score formula.
      
      Format the output using Markdown. Keep it professional, encouraging, and concise (under 250 words).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a concise, helpful academic consultant.",
        thinkingConfig: { thinkingBudget: 0 } // Speed over deep thought for this
      }
    });

    return response.text || "Could not generate analysis.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate AI analysis at this time. Please check your API key.";
  }
};