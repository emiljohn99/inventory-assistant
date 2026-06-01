"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function InventoryPage() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:8000/inventory")
      .then((res) => setItems(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Inventory</h1>

      {items.map((item) => (
        <div key={item.id}>
          {item.ingredient_name} - {item.quantity} {item.unit}
        </div>
      ))}
    </div>
  );

  
}   