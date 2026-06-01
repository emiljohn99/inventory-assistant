"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function AIRecipes() {

  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [cuisine, setCuisine] =
    useState("");
  const [mealType, setMealType] =useState("");
  const fetchRecipes = async () => {

    try {

      setLoading(true);

      const res = await axios.get(
  `http://127.0.0.1:8000/ai-recommendations?cuisine=${encodeURIComponent(
    cuisine
  )}&meal_type=${encodeURIComponent(
    mealType
  )}`
);

      setRecipes(res.data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchRecipes();

  }, []);

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          AI Recipe Recommendations
        </h1>

        <div className="bg-white p-6 rounded-xl shadow-md mb-8">

          <h2 className="text-xl font-semibold mb-4">
            Cuisine Preference
          </h2>

          <div className="flex gap-4">

            <input
              type="text"
              placeholder="Example: Indian, Italian, High Protein, Keto..."
              value={cuisine}
              onChange={(e) =>
                setCuisine(e.target.value)
              }
              className="flex-1 border p-3 rounded-lg"
            />
            <div className="mt-4">

  <select
    value={mealType}
    onChange={(e) =>
      setMealType(e.target.value)
    }
    className="border p-3 rounded-lg w-full"
  >
    <option value="Any">
      Any Meal Type
    </option>

    <option value="Heavy Meal">
      Heavy Meal
    </option>

    <option value="Light Meal">
      Light Meal
    </option>

    <option value="Snack">
      Snack
    </option>

    <option value="Drink">
      Drink
    </option>

    <option value="Dessert">
      Dessert
    </option>

    <option value="Breakfast">
      Breakfast
    </option>

    <option value="Lunch">
      Lunch
    </option>

    <option value="Dinner">
      Dinner
    </option>

    <option value="High Protein">
      High Protein
    </option>

    <option value="Healthy">
      Healthy
    </option>

  </select>

</div>

            <button
              onClick={fetchRecipes}
              className="bg-black text-white px-6 py-3 rounded-lg hover:opacity-80"
            >
              Generate Recipes
            </button>

          </div>

        </div>

        {loading && (

          <div className="bg-white p-6 rounded-xl shadow-md">

            Generating recipes...

          </div>

        )}

        {!loading && (

          <div className="grid md:grid-cols-2 gap-6">

            {recipes.map(
              (recipe: any, index: number) => (

                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md p-6"
                >

                  <h2 className="text-2xl font-bold">
                    {recipe.recipe_name}
                  </h2>

                  <div className="mt-4">

                    <p className="font-semibold">
                      Feasibility Score
                    </p>

                    <p>
                      {recipe.feasibility_score}/10
                    </p>

                  </div>

                  <div className="mt-4">

                    <p className="font-semibold">
                      Why It Works
                    </p>

                    <p>
                      {recipe.why_it_works}
                    </p>

                  </div>

                  <div className="mt-4">

                    <p className="font-semibold text-red-600">
                      Missing Ingredients
                    </p>

                    {(recipe.missing_ingredients || [])
                      .length > 0 ? (

                      recipe.missing_ingredients.map(
                        (
                          ingredient: string,
                          idx: number
                        ) => (

                          <p key={idx}>
                            ❌ {ingredient}
                          </p>

                        )
                      )

                    ) : (

                      <p>
                        None
                      </p>

                    )}

                  </div>

                  <div className="mt-4">

                    <p className="font-semibold text-blue-600">
                      Substitutions
                    </p>

                    {(recipe.substitutions || [])
                      .length > 0 ? (

                      recipe.substitutions.map(
                        (
                          substitution: string,
                          idx: number
                        ) => (

                          <p key={idx}>
                            🔄 {substitution}
                          </p>

                        )
                      )

                    ) : (

                      <p>
                        None
                      </p>

                    )}

                  </div>

                  <div className="mt-4">

                    <p className="font-semibold text-green-600">
                      Cooking Steps
                    </p>

                    <ol className="list-decimal ml-5 mt-2">

                      {(recipe.steps || []).map(
                        (
                          step: string,
                          idx: number
                        ) => (

                          <li
                            key={idx}
                            className="mb-1"
                          >
                            {step}
                          </li>

                        )
                      )}

                    </ol>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>

    </div>

  );
}