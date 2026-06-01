"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function RecommendationsPage() {

  const [recipes, setRecipes] = useState<any[]>([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/recommendations")
      .then((res) => {
        setRecipes(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const saveRecipe = async (recipeId: number) => {
  try {

    await axios.post(
      `http://127.0.0.1:8000/save-recipe/${recipeId}`
    );

    alert("Recipe saved!");

  } catch (error) {

    console.error(error);
    alert("Failed to save recipe");

  }
};
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Recommended Recipes
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {recipes.map((recipe) => (

            <div
              key={recipe.id}
              className="bg-white rounded-xl shadow-md p-6"
            >

              <h2 className="text-2xl font-bold">
                {recipe.title}
              </h2>

              <p className="text-gray-600 mt-2">
                Cuisine: {recipe.cuisine}
              </p>

              <div className="mt-4">

                <div className="flex justify-between">
                  <span>Match Score</span>

                  <span className="font-semibold">
                    {recipe.match_percentage}%
                  </span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3 mt-2">

                  <div
                    className="bg-green-500 h-3 rounded-full"
                    style={{
                      width: `${recipe.match_percentage}%`
                    }}
                  />

                </div>

              </div>

              <div className="mt-6">

                <h3 className="font-semibold text-green-600 mb-2">
                  Available Ingredients
                </h3>

                {(recipe.matched_ingredients || []).map(
  (ingredient: string, index: number) => (
    <p key={`${ingredient}-${index}`}>
      ✓ {ingredient}
    </p>
  )
)}

              </div>

              <div className="mt-6">

                <h3 className="font-semibold text-red-600 mb-2">
                  Missing Ingredients
                </h3>

                {(recipe.missing_ingredients || []).map(
  (ingredient: string, index: number) => (
    <p key={`${ingredient}-${index}`}>
      ❌ {ingredient}
    </p>
  )
)}

              </div>

              <button
  onClick={() => saveRecipe(recipe.id)}
  className="mt-6 w-full bg-black text-white py-2 rounded-lg hover:opacity-80"
>
  Save Recipe
</button>
                
            </div>

          ))}

        </div>

      </div>

    </div>
  );
}