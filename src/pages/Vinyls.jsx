import React from "react";
import { vinyls } from "../data/mockData";
import VinylCard from "../components/VinylCard";
import { getFromStorage, setToStorage } from "../utils/storage";
import { useState } from "react";

export default function Vinyls(){
  const [cart, setCart] = useState(getFromStorage("cart", []));

  const addVinyl = (vinyl) => {
    if (vinyl.stock <= 0) { alert("Agotado"); return; }
    const updated = [...cart, { type: "vinyl", item: vinyl }];
    setCart(updated); setToStorage("cart", updated);
    alert("Vinilo añadido al carrito");
  };

  return (
    <div>
      <h2>Vinilos en venta</h2>
      <div className="grid">
        {vinyls.map(v => <VinylCard key={v.id} vinyl={v} onAddVinyl={addVinyl}/>)}
      </div>
    </div>
  );
}
