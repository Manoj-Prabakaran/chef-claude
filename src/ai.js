const NETLIFY_FUNCTION_URL = "/.netlify/functions/chef-gemini";

export async function getRecipeFromChefGemini(ingredientsArr) {
    const response = await fetch(NETLIFY_FUNCTION_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            ingredients: ingredientsArr,
        }),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
            `Chef Gemini request failed: ${response.status} ${errorText}`
        );
    }

    const data = await response.json();

    return data.recipe;
}