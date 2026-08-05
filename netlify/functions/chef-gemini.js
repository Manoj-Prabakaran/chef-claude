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