const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page.
`;

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const handler = async (event) => {
  try {
    const body = event.body ? JSON.parse(event.body) : {};

    const ingredients = Array.isArray(body.ingredients)
      ? body.ingredients
      : [];

    const ingredientsString = ingredients.join(", ");

    const prompt = `
${SYSTEM_PROMPT}

I have these ingredients:
${ingredientsString}

Please give me a recipe you'd recommend I make.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: prompt,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        recipe: response.text,
      }),
    };

  } catch (error) {
    console.error("Chef Gemini error:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error.message,
      }),
    };
  }
};