import React, { useEffect, useState } from "react";
import { songs, vinyls } from "../data/mockData";
import SongCard from "../components/SongCard";
import VinylCard from "../components/VinylCard";
import { getFromStorage, setToStorage } from "../utils/storage";

export default function Catalog(){
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState(getFromStorage("cart", []));
  const [selectedSongVinyls, setSelectedSongVinyls] = useState([]);

  useEffect(()=> setItems(songs), []);

  const addMp3 = (song) => {
    const updated = [...cart, { type: "mp3", item: song }];
    setCart(updated); setToStorage("cart", updated);
    alert("MP3 añadido al carrito");
  };

  const showVinylsForSong = (song) => {
    // Buscar vinilos que contengan la canción
    const found = vinyls.filter(v => v.songs.includes(song.id));
    setSelectedSongVinyls(found);
    if(found.length === 0) alert("No hay vinilos relacionados con esta canción");
  };

  const addVinyl = (vinyl) => {
    const updated = [...cart, { type: "vinyl", item: vinyl }];
    setCart(updated); setToStorage("cart", updated);
    alert("Vinilo añadido al carrito");
  };

  return (
    <div>
      <h2>Catálogo de canciones MP3</h2>
      <div className="grid">
        {items.map(s => (
          <SongCard key={s.id} song={s} onAddMp3={addMp3} onShowVinyls={showVinylsForSong}/>
        ))}
      </div>

      <h2>Vinilos relacionados</h2>
      <div className="grid">
        {selectedSongVinyls.map(v => <VinylCard key={v.id} vinyl={v} onAddVinyl={addVinyl}/>)}
      </div>
    </div>
  );
}
