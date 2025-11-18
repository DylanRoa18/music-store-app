import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Vinyls from "./pages/Vinyls";
import Cart from "./pages/Cart";
import ProviderDashboard from "./pages/ProviderDashboard";
import Auth from "./pages/Auth";

export default function App() {
  return (
    <div className="app">
      <header className="nav">
        <h1><Link to="/">PoliSongStock</Link></h1>
        <nav>
          <Link to="/catalog">Catálogo</Link>
          <Link to="/vinyls">Vinilos</Link>
          <Link to="/cart">Carrito</Link>
          <Link to="/provider">Proveedor</Link>
          <Link to="/auth">Login</Link>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/vinyls" element={<Vinyls />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/provider" element={<ProviderDashboard />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </main>

      <footer className="footer">© PoliSongStock - Demo funcional</footer>
    </div>
  );
}
