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

    const prompt = `${SYSTEM_PROMPT}
I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`

    const apiResponse = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
            {
            parts: [
                {
                text: prompt
                }
            ]
            }
        ],
      }),
    })

    if (!apiResponse.ok) {
      const bodyText = await apiResponse.text()
      console.error("Chef Gemini API error", apiResponse.status, bodyText)
      return {
        statusCode: 500,
        body: JSON.stringify({ error: `Gemini API error: ${apiResponse.status}` }),
      }
    }

    const data = await apiResponse.json()
    const recipe = data?.candidates?.[0]?.output || data?.output || ""

    return {
      statusCode: 200,
      body: JSON.stringify({ recipe }),
    }
  } catch (error) {
    console.error("chef-gemini error:", error)
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message ?? "Server error" }),
    }
  }
}