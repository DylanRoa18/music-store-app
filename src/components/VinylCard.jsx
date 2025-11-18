import React from "react";

export default function VinylCard({ vinyl, onAddVinyl }) {
  return (
    <div className="card">
      <div className="vinyl-top">
        <div className="cover-placeholder">Carátula</div>
        <div>
          <h3>{vinyl.name}</h3>
          <p>{vinyl.artist} • {vinyl.year}</p>
          <p><b>Precio:</b> ${vinyl.price} • <b>Stock:</b> {vinyl.stock}</p>
        </div>
      </div>
      <ul>
        {vinyl.songs.map(sid => <li key={sid}>{sid}</li>)}
      </ul>
      <div className="card-actions">
        <button disabled={vinyl.stock <= 0} onClick={() => onAddVinyl(vinyl)}>
          {vinyl.stock <= 0 ? "Agotado" : `Añadir Vinilo ($${vinyl.price})`}
        </button>
      </div>
    </div>
  );
}
