"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

export async function generateIdea(formData: FormData) {
  try {
    const stack = formData.get("stack")?.toString() || "";
    const skill = formData.get("skill")?.toString() || "Intermediate";
    const focus = formData.get("focus")?.toString() || "";

    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY environment variable is not set.");
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // or gemini-1.5-flash

    const prompt = `
      You are a pragmatic developer mentor. Your goal is to generate a specific, actionable, and non-generic project idea for a developer.
      
      Tech Stack: ${stack || "Any stack"}
      Skill Level: ${skill}
      Focus/Interests: ${focus || "Anything"}
      
      The idea must NOT be a simple to-do list or generic blog. Make it a sharp, useful developer utility or unique app.
      
      Return ONLY a raw JSON object (no markdown, no markdown code blocks, just the raw JSON) with the following exact keys:
      {
        "title": "Short catchy title",
        "description": "1-2 sentence description of what it does",
        "audience": "Who this is for (e.g., developers, writers, local businesses)"
      }
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text().trim();
    
    // Remove potential markdown fences from the response
    const cleanJsonString = responseText.replace(/^```json/m, "").replace(/```$/m, "").trim();
    
    const parsedIdea = JSON.parse(cleanJsonString);
    
    // Add the original stack for display purposes
    return {
      success: true,
      data: {
        ...parsedIdea,
        stack: stack || "Framework Agnostic"
      }
    };
  } catch (error: any) {
    console.error("Error generating idea:", error);
    return {
      success: false,
      error: error.message || "Failed to generate idea. Please try again."
    };
  }
}
