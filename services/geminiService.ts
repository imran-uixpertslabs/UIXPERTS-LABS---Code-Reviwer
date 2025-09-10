
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function reviewCode(code: string, language: string): Promise<string> {
  const model = 'gemini-2.5-flash';
  
  const prompt = `
    You are an expert code reviewer with years of experience in software engineering.
    Please provide a thorough and constructive review of the following ${language} code.

    Analyze the code for:
    1.  **Bugs and Errors**: Identify potential bugs, logic errors, and edge cases that might have been missed.
    2.  **Performance**: Suggest optimizations for performance bottlenecks.
    3.  **Security**: Point out potential security vulnerabilities.
    4.  **Best Practices & Readability**: Recommend improvements for code style, clarity, maintainability, and adherence to ${language} conventions.
    5.  **Simplification**: Suggest ways to simplify complex code or logic.

    Provide your feedback in a clear, actionable format using Markdown. Use code snippets to illustrate your points where helpful.
    Start with a brief summary of the code's quality, then provide detailed feedback.

    Code to review:
    \`\`\`${language}
    ${code}
    \`\`\`
    `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    
    if (response && response.text) {
      return response.text;
    } else {
      throw new Error("Received an empty response from the API.");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get code review from Gemini. Please check the console for more details.");
  }
}
