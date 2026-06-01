"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";

export default function InventoryPage() {
  const [items, setItems] = useState<any[]>([]);

  const [ingredientName, setIngredientName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  const fetchInventory = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/inventory"
    );

    setItems(res.data);
  };

  useEffect(() => {
  axios
    .get("http://127.0.0.1:8000/inventory")
    .then((res) => {
      console.log("SUCCESS", res.data);
      setItems(res.data);
    })
    .catch((err) => {
      console.error("AXIOS ERROR:", err);
    });
}, []);

<div className="flex gap-4 mb-8">

  <Link
    href="/"
    className="bg-black text-white px-4 py-2 rounded"
  >
    Inventory
  </Link>

  <Link
    href="/recommendations"
    className="bg-black text-white px-4 py-2 rounded"
  >
    Recommendations
  </Link>

  <Link
    href="/saved"
    className="bg-black text-white px-4 py-2 rounded"
  >
    Saved Recipes
  </Link>

</div>

  const addIngredient = async () => {

  if (
    !ingredientName ||
    !quantity ||
    !unit ||
    !expiryDate
  ) {
    alert("Please fill all fields");
    return;
  }

  await axios.post(
    "http://127.0.0.1:8000/inventory",
    {
      ingredient_name: ingredientName,
      quantity: Number(quantity),
      unit,
      expiry_date: expiryDate
    }
  );

  await fetchInventory();
};
const deleteIngredient = async (id: number) => {
  try {
    await axios.delete(
      `http://127.0.0.1:8000/inventory/${id}`
    );

    fetchInventory();
  } catch (error) {
    console.error(error);
  }
};
  return (
  <div className="min-h-screen bg-gray-100 p-8">
    <div className="max-w-4xl mx-auto">

      <h1 className="text-4xl font-bold mb-8">
        Inventory Assistant
      </h1>
<div className="flex gap-4 mb-8">

  <Link
    href="/ai-recipes"
    className="bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700"
  >
    🍳 Generate AI Recipes
  </Link>

  <Link
    href="/saved"
    className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
  >
    📖 Saved Recipes
  </Link>

</div>
      <div className="bg-white p-6 rounded-xl shadow-md mb-8">

        <h2 className="text-xl font-semibold mb-4">
          Add Ingredient
        </h2>

        <div className="grid grid-cols-2 gap-4">

          <input
            className="border p-2 rounded"
            placeholder="Ingredient"
            value={ingredientName}
            onChange={(e) =>
              setIngredientName(e.target.value)
            }
          />

          <input
            className="border p-2 rounded"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) =>
              setQuantity(e.target.value)
            }
          />

          <input
            className="border p-2 rounded"
            placeholder="Unit"
            value={unit}
            onChange={(e) =>
              setUnit(e.target.value)
            }
          />

          <input
            className="border p-2 rounded"
            type="date"
            value={expiryDate}
            onChange={(e) =>
              setExpiryDate(e.target.value)
            }
          />
        </div>

        <button
          onClick={addIngredient}
          className="mt-4 bg-black text-white px-4 py-2 rounded hover:opacity-80"
        >
          Add Ingredient
        </button>

      </div>

      <h2 className="text-2xl font-semibold mb-4">
        Current Inventory
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white p-5 rounded-xl shadow-md"
          >
            <h3 className="text-xl font-semibold">
              {item.ingredient_name}
            </h3>

            <p className="text-gray-600 mt-2">
              Quantity: {item.quantity} {item.unit}
            </p>

           <p
  className={
    item.expiry_date
      ? "text-orange-500"
      : "text-gray-500"
  }
>
  Expiry: {item.expiry_date || "Not Set"}
</p>

            <button
              onClick={() =>
                deleteIngredient(item.id)
              }
              className="mt-4 bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600"
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  </div>
);
}
