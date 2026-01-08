import React, {useState} from "react"

import IngredientsList from "./IngredientsList"
import ClaudeReciepe from "./ClaudeReciepe"

export default function Main(){

    const[ingredients, setIngredients] = useState([])

    const [recipeShown, setReciepeShown] = React.useState("")

    const recipeSection = React.useRef(null)
    
    React.useEffect(() => {
        if (recipeShown !== "" && recipeSection.current !== null) {
            recipeSection.current.scrollIntoView({behavior: "smooth"})
        }
    }, [recipeShown])

    function getReciepe(){
        setReciepeShown(prevShowm => ! prevShowm)
    }

    function addIngredients(formData) {
        
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }

    

    return(
        <main>
            <form action={addIngredients}className="add-ingredient-form">
                <input 
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>
            { ingredients.length>0 && <IngredientsList recipeSection={recipeSection} ingredients = {ingredients} getReciepe = {getReciepe} />}
            {recipeShown ? <ClaudeReciepe /> : null}
        </main>
    )
}