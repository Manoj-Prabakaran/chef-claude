import React, {useState, useEffect, useRef} from "react"

import IngredientsList from "./IngredientsList"
import ClaudeReciepe from "./ClaudeReciepe"
import { getRecipeFromChefGemini } from "../ai"


export default function Main(){
    
    const[ingredients, setIngredients] = useState([])

    const [recipe, setRecie] = useState("")

    const recipeSection = useRef(null)
    
    useEffect(() => {
        if (recipe !== "" && recipeSection.current !== null) {
            recipeSection.current.scrollIntoView({behavior: "smooth"})
        }
    }, [recipe])

    async function getReciepe(){
        const receipeMarkDowm = await getRecipeFromChefGemini(ingredients)
        setRecie(receipeMarkDowm)
    }

    function addIngredients(event) {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        const newIngredient = formData.get("ingredient")
        if (!newIngredient) return
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
        event.currentTarget.reset()
    }

    
    return(
        <main>
            <form onSubmit={addIngredients} className="add-ingredient-form">
                <input 
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>
            { ingredients.length>0 && <IngredientsList recipeSection={recipeSection} ingredients = {ingredients} getReciepe = {getReciepe} />}
            {recipe ? <ClaudeReciepe recipe={recipe} /> : null}
        </main>
    )
}