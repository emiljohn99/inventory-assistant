"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function SavedRecipesPage() {

  const [savedRecipes, setSavedRecipes] =
    useState<any[]>([]);

  const fetchSavedRecipes = async () => {

    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/saved-recipes"
      );

      setSavedRecipes(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  useEffect(() => {

    fetchSavedRecipes();

  }, []);

  const removeSavedRecipe = async (
  savedId: number
) => {

  try {

    await axios.delete(
      `http://127.0.0.1:8000/saved-recipes/${savedId}`
    );

    fetchSavedRecipes();

  } catch (error) {

    console.error(error);

  }

};
  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Saved Recipes
        </h1>

        {savedRecipes.length === 0 ? (

          <div className="bg-white p-6 rounded-xl shadow-md">

            No saved recipes yet.

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {savedRecipes.map((recipe) => (

              <div
                key={recipe.saved_id}
                className="bg-white rounded-xl shadow-md p-6"
              >

                <h2 className="text-2xl font-bold">
                  {recipe.title}
                </h2>

                <p className="text-gray-600 mt-2">
                  Cuisine: {recipe.cuisine}
                </p>

                <p className="text-sm text-gray-500 mt-4">
                  Saved:
                  {" "}
                  {new Date(
                    recipe.saved_at
                  ).toLocaleDateString()}
                </p>

                <button
  onClick={() =>
    removeSavedRecipe(
      recipe.saved_id
    )
  }
  className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
>
  Remove
</button>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );
}