"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

export async function generateDetails(idea: { title: string; description: string; stack: string; }) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY environment variable is not set.");
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      You are an expert technical product manager. I have a project idea:
      
      Title: ${idea.title}
      Description: ${idea.description}
      Tech Stack: ${idea.stack}
      
      Generate a list of 3-5 core MVP (Minimum Viable Product) features or milestones to build this project.
      Keep each feature concise and actionable (1-2 sentences).
      
      Return ONLY a raw JSON array of strings (no markdown, no markdown code blocks, just the raw JSON array).
      Example format:
      [
        "User authentication with role-based access control.",
        "Real-time dashboard to monitor metrics.",
        "REST API endpoints for data ingestion."
      ]
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text().trim();
    
    // Remove potential markdown fences from the response
    const cleanJsonString = responseText.replace(/^```json/m, "").replace(/```$/m, "").trim();
    
    const parsedFeatures = JSON.parse(cleanJsonString);
    
    if (!Array.isArray(parsedFeatures)) {
        throw new Error("Generated content is not an array");
    }

    return {
      success: true,
      data: parsedFeatures
    };
  } catch (error: any) {
    console.error("Error generating details:", error);
    return {
      success: false,
      error: error.message || "Failed to generate details. Please try again."
    };
  }
}
