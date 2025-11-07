import { CohereClient } from "cohere-ai";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY
});

const candidate = JSON.parse(fs.readFileSync("./candidate.json", "utf8"));

export async function generateEmail(company, about) {
  const prompt = `
Write a short professional cold email from ${candidate.name}, a ${candidate.role},
showing interest in ${company}. Candidate skills: ${candidate.skills.join(", ")}.
Company info: ${about}.
Keep tone polite, personalized, and concise.
  `;

  try {
    const response = await cohere.chat({
      model: "command-r-08-2024",
      message: prompt,
      temperature: 0.7,
    });

    return response.text.trim();
  } catch (error) {
    console.error("❌ Cohere Chat API Error:", error);
    throw new Error(error.message);
  }
}
