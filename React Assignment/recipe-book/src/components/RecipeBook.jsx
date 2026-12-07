
import { useState } from "react";

function RecipeBook() {

  const [recipes, setRecipes] = useState([]);

  const [recipeName, setRecipeName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");

  // Add Recipe
  const handleAddRecipe = (e) => {
    e.preventDefault();

    if (!recipeName || !ingredients || !instructions) {
      alert("Please fill all fields");
      return;
    }

    const newRecipe = {
      id: Date.now(),
      name: recipeName,
      ingredients: ingredients,
      instructions: instructions
    };

    setRecipes([...recipes, newRecipe]);

    setRecipeName("");
    setIngredients("");
    setInstructions("");

    alert("Recipe added successfully!");
  };

  // Delete Recipe
  const handleDelete = (id) => {
    const updatedRecipes = recipes.filter(
      (recipe) => recipe.id !== id
    );

    setRecipes(updatedRecipes);
  };

  return (
    <div>
      <h1>My Recipe Book</h1>

      <h2>Add New Recipe</h2>

      <form onSubmit={handleAddRecipe}>

        <input
          type="text"
          placeholder="Recipe Name"
          value={recipeName}
          onChange={(e) => setRecipeName(e.target.value)}
        />

        <br /><br />

        <textarea
          placeholder="Enter Ingredients"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
        />

        <br /><br />

        <textarea
          placeholder="Enter Instructions"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
        />

        <br /><br />

        <button type="submit">Add Recipe</button>

      </form>

      <hr />

      <h2>All Recipes</h2>

      {recipes.length === 0 ? (
        <p>No recipes available. Add your first recipe!</p>
      ) : (

        recipes.map((recipe) => (

          <div key={recipe.id}>

            <h3>{recipe.name}</h3>

            <h4>Ingredients:</h4>
            <p>{recipe.ingredients}</p>

            <h4>Instructions:</h4>
            <p>{recipe.instructions}</p>

            <button onClick={() => handleDelete(recipe.id)}>
              Delete Recipe
            </button>

            <hr />

          </div>

        ))

      )}

    </div>
  );
}

export default RecipeBook;
