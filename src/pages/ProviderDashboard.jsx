import React, { useEffect, useState } from "react";
import { getFromStorage, setToStorage } from "../utils/storage";
import { vinyls } from "../data/mockData";

export default function ProviderDashboard(){
  const [orders, setOrders] = useState(getFromStorage("orders", []));
  const [catalog, setCatalog] = useState(vinyls);

  useEffect(()=> {
    setOrders(getFromStorage("orders", []));
  }, []);

  const acceptOrder = (orderId) => {
    const updated = orders.map(o => o.id === orderId ? {...o, status: "accepted", estimatedShipmentDate: new Date(Date.now()+3*24*3600*1000).toISOString()} : o);
    setOrders(updated); setToStorage("orders", updated);
    alert("Orden aceptada. Correo enviado al comprador (simulado).");
  };
  const rejectOrder = (orderId) => {
    const reason = prompt("Observación de rechazo:");
    if(reason === null) return;
    const updated = orders.map(o => o.id === orderId ? {...o, status: "rejected", rejectionNote: reason } : o);
    setOrders(updated); setToStorage("orders", updated);
    alert("Orden rechazada. Correo enviado al comprador (simulado).");
  };

  return (
    <div>
      <h2>Panel de Proveedor</h2>
      <section>
        <h3>Catálogo (admin)</h3>
        <ul>
          {catalog.map(v => <li key={v.id}>{v.name} - Stock: {v.stock} - ${v.price}</li>)}
        </ul>
      </section>

      <section>
        <h3>Órdenes recibidas</h3>
        {orders.length === 0 ? <p>No hay órdenes</p> : orders.map(o => (
          <div key={o.id} className="order">
            <p><b>{o.id}</b> - Estado: {o.status}</p>
            <p>Comprador: {o.buyer.name} ({o.buyer.email})</p>
            <p>Items: {o.items.length}</p>
            <div>
              {o.status === "created" && (
                <>
                  <button onClick={() => acceptOrder(o.id)}>Aceptar</button>
                  <button onClick={() => rejectOrder(o.id)}>Rechazar</button>
                </>
              )}
              {o.status === "accepted" && <p>Enviado estimado: {new Date(o.estimatedShipmentDate).toLocaleDateString()}</p>}
              {o.status === "rejected" && <p>Motivo: {o.rejectionNote}</p>}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
