import React, { useState, useEffect } from "react";
import { getFromStorage, setToStorage } from "../utils/storage";
import { users } from "../data/mockData";

export default function Cart(){
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(getFromStorage("orders", []));
  const [buyer] = useState(users[0]); // mock

  useEffect(() => {
    setCart(getFromStorage("cart", []));
  }, []);

  const total = cart.reduce((s, c) => s + (c.item.price || 0), 0);

  const placeOrder = () => {
    if (cart.length === 0) { alert("Carrito vacío"); return; }
    const order = {
      id: "o" + Date.now(),
      buyer: { name: buyer.name, email: buyer.email, purchases: buyer.purchases || 0 },
      items: cart,
      status: "created",
      createdAt: new Date().toISOString(),
      providerId: "p1"
    };
    const updatedOrders = [...orders, order];
    setOrders(updatedOrders); setToStorage("orders", updatedOrders);
    setCart([]); setToStorage("cart", []);
    alert("Orden generada. El proveedor recibirá notificación (simulada).");
  };

  return (
    <div>
      <h2>Carrito</h2>
      {cart.length === 0 ? <p>Carrito vacío</p> : (
        <>
          <ul>
            {cart.map((c,i) => <li key={i}>{c.type} - {c.item.title || c.item.name} - ${c.item.price}</li>)}
          </ul>
          <p><b>Total:</b> ${total.toFixed(2)}</p>
          <button onClick={placeOrder}>Realizar compra</button>
        </>
      )}

      <h3>Órdenes (simuladas)</h3>
      <ul>
        {orders.map(o => (
          <li key={o.id}>
            {o.id} - {o.status} - {o.items.length} ítems - {new Date(o.createdAt).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}
