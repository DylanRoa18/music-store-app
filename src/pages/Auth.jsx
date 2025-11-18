import React from "react";
import { users } from "../data/mockData";
import { setToStorage } from "../utils/storage";

export default function Auth(){
  const loginAsProvider = () => {
    setToStorage("auth", users[1]);
    alert("Logueado como proveedor (simulado)");
  };
  const logout = () => {
    localStorage.removeItem("auth");
    alert("Sesión cerrada");
  };

  return (
    <div>
      <h2>Autenticación (demo)</h2>
      <p>Usuarios de demo disponibles:</p>
      <ul>
        {users.map(u => <li key={u.id}>{u.name} - {u.role}</li>)}
      </ul>
      <button onClick={loginAsProvider}>Login como proveedor demo</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
