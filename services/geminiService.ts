import { GoogleGenAI } from "@google/genai";

// FIX: Initialize the GoogleGenAI client directly, assuming the API key is set in the environment as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const generatePrompt = (seedKeyword: string, suggestions: string[]): string => {
  return `
You are a world-class YouTube content strategy expert. Your task is to analyze a list of YouTube search suggestions for a given seed keyword.

Seed Keyword: "${seedKeyword}"

YouTube Suggestions:
- ${suggestions.join('\n- ')}

Based on this data, provide a detailed analysis covering the following points. Respond in clear, easy-to-read markdown.

### Main Themes & User Intent
Identify the primary topics and what users are likely looking for (e.g., tutorials, entertainment, reviews, full episodes, music).

### Content Ideas
Generate at least 5 distinct and creative video content ideas that would perform well. For each idea, suggest a compelling, clickable title.

### Keyword Clustering
Group the related keywords into logical categories to understand the audience better.
  `;
};

export async function analyzeKeywordsWithGemini(seedKeyword: string, suggestions: string[]): Promise<string> {
  // FIX: Remove redundant API key check as per the assumption that it's always configured.
  if (suggestions.length === 0) {
    return "No suggestions provided to analyze.";
  }

  try {
    const prompt = generatePrompt(seedKeyword, suggestions);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "An error occurred while analyzing the keywords with AI. Please check the console for details.";
  }
}
