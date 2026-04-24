import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export interface SentimentData {
  sentiment: 'positive' | 'negative' | 'neutral';
  score: number; // 0 to 100
  summary: string;
}

export interface AnalysisResult {
  overallSentiment: {
    positive: number;
    negative: number;
    neutral: number;
  };
  negativePhrases: { text: string; value: number }[];
  individualAnalyses: {
    comment: string;
    sentiment: 'positive' | 'negative' | 'neutral';
    reason: string;
  }[];
}

export async function analyzeComments(comments: string[]): Promise<AnalysisResult> {
  if (comments.length === 0) {
    return {
      overallSentiment: { positive: 0, negative: 0, neutral: 0 },
      negativePhrases: [],
      individualAnalyses: []
    };
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the sentiment of the following social media comments. 
    Provide an overall percentage for positive, negative, and neutral sentiments.
    Identify the top recurring negative phrases if any.
    Also provide a brief breakdown for each individual comment.

    Comments:
    ${comments.map((c, i) => `${i + 1}. ${c}`).join('\n')}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallSentiment: {
            type: Type.OBJECT,
            properties: {
              positive: { type: Type.NUMBER },
              negative: { type: Type.NUMBER },
              neutral: { type: Type.NUMBER }
            },
            required: ["positive", "negative", "neutral"]
          },
          negativePhrases: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                text: { type: Type.STRING },
                value: { type: Type.NUMBER, description: "Frequency/weight (1-10)" }
              },
              required: ["text", "value"]
            }
          },
          individualAnalyses: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                comment: { type: Type.STRING },
                sentiment: { type: Type.STRING, enum: ["positive", "negative", "neutral"] },
                reason: { type: Type.STRING }
              },
              required: ["comment", "sentiment", "reason"]
            }
          }
        },
        required: ["overallSentiment", "negativePhrases", "individualAnalyses"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse Gemini response:", e);
    throw new Error("Analysis failed. Please try again.");
  }
}
