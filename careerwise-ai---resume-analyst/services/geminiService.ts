
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, ExperienceLevel } from "../types";

export const analyzeResume = async (
  resumeText: string,
  targetRole: string,
  experienceLevel: ExperienceLevel
): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analyze the following resume against the target job role for an ${experienceLevel} level candidate.
    
    Resume Text:
    ${resumeText}
    
    Target Job Role:
    ${targetRole}
    
    Experience Level:
    ${experienceLevel}
    
    Tasks:
    1. Calculate a skill match percentage (0-100).
    2. Identify matched skills.
    3. Identify missing or weak skills.
    4. Provide clear suggestions for improvement.
    5. Create a 30-day learning roadmap (4 weeks).
    6. Suggest 2 mini projects.
    7. Suggest 3 keywords for ATS optimization.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          matchPercentage: { type: Type.NUMBER },
          matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          improvementSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          roadmap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                week: { type: Type.NUMBER },
                focus: { type: Type.STRING },
                tasks: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["week", "focus", "tasks"]
            }
          },
          miniProjects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["title", "description"]
            }
          },
          atsKeywords: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: [
          "matchPercentage", 
          "matchedSkills", 
          "missingSkills", 
          "improvementSuggestions", 
          "roadmap", 
          "miniProjects", 
          "atsKeywords"
        ]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI service");
  
  return JSON.parse(text);
};
