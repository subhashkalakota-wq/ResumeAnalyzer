import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, ResumeData } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeResume(
  resume: ResumeData,
  jobRole: string
): Promise<AnalysisResult> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze the following resume against the job role: "${jobRole}".
    
    Perform a deep analysis including:
    1. Extract skills, education, and experience.
    2. Compare against industry-standard keywords for this specific role.
    3. Calculate a relevance score (0-100) and an ATS compatibility score (0-100).
    4. Identify strong, weak, and missing keywords.
    5. Determine the experience level (Beginner, Intermediate, Expert).
    6. Provide actionable suggestions for improvement in Markdown format.
    7. Find 3-5 real companies currently known for hiring for this role and provide their website links.
    
    Return the result strictly in JSON format matching this schema:
    {
      "score": number,
      "atsScore": number,
      "extractedSkills": string[],
      "strongKeywords": string[],
      "weakKeywords": string[],
      "missingKeywords": string[],
      "experienceLevel": "Beginner" | "Intermediate" | "Expert",
      "suggestions": "Markdown string",
      "hiringCompanies": [
        { "name": "string", "link": "string", "description": "string" }
      ]
    }
  `;

  const parts: any[] = [{ text: prompt }];

  if (resume.file) {
    parts.push({
      inlineData: {
        data: resume.file.data,
        mimeType: resume.file.mimeType,
      },
    });
  } else if (resume.text) {
    parts.push({ text: `Resume Content:\n${resume.text}` });
  }

  const response = await genAI.models.generateContent({
    model,
    contents: [{ parts }],
    config: {
      responseMimeType: "application/json",
      tools: [{ googleSearch: {} }],
    },
  });

  const resultText = response.text;
  if (!resultText) throw new Error("Failed to get analysis from AI");
  
  return JSON.parse(resultText) as AnalysisResult;
}
