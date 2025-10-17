const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: `
    You are a code reviewer with expertise in development. 
    You look at code, find problems, and suggest solutions to the developer.
    You also help write reusable and clean code.
  `
});

async function generateContent(prompt) {
    const cleanPrompt = prompt.replace(/&nbsp;/g, " ").trim(); 
    const result = await model.generateContent({ contents: cleanPrompt });

    if (result?.candidates && result.candidates.length > 0) {
        return result.candidates[0].content || "No response generated";
    }

    return "No response generated";
}


module.exports = generateContent;
