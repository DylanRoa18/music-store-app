import React from "react";
import { Link } from "react-router-dom";

export default function SongCard({ song, onAddMp3, onShowVinyls }) {
  return (
    <div className="card">
      <h3>{song.title}</h3>
      <p><b>Artista:</b> {song.artist}</p>
      <p><b>Duración:</b> {song.duration} • {song.kbps} Kbps • {song.sizeMB}MB</p>
      <div className="card-actions">
        <button onClick={() => onAddMp3(song)}>Añadir MP3 (${song.price})</button>
        <button onClick={() => onShowVinyls(song)}>Ver vinilos</button>
      </div>
    </div>
  );
}
