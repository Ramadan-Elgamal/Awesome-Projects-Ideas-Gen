require('dotenv').config({ path: '.env.local' });
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function run() {
  try {
    const key = process.env.GEMINI_API_KEY;
    if (!key) throw new Error("No API key");
    console.log("Checking models...");
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;
    const response = await fetch(url);
    const data = await response.json();
    if (data.models) {
      console.log("Available models:");
      data.models.forEach(m => console.log(m.name));
    } else {
      console.log("Response:", data);
    }
  } catch (err) {
    console.error(err);
  }
}
run();
