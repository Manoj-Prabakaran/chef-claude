import { GoogleGenAI } from "@google/genai";

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page.
`;

export const handler = async (event) => {
  if (!process.env.GEMINI_API_KEY) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Missing GEMINI_API_KEY" }),
    }
  }

  try {
    const body = event.body ? JSON.parse(event.body) : {}
    const ingredients = Array.isArray(body.ingredients) ? body.ingredients : []
    const ingredientsString = ingredients.join(", ")

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    })

    const msg = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `${SYSTEM_PROMPT}
I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`,
    })

    return {
      statusCode: 200,
      body: JSON.stringify({ recipe: msg.text }),
    }
  } catch (error) {
    console.error("chef-gemini error:", error)
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message ?? "Server error" }),
    }
  }
}