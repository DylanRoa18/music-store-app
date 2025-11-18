// Datos de ejemplo. Reemplázalos por tu API cuando quieras.
export const songs = [
  { id: "s1", title: "Canción A", artist: "Artista X", price: 1.29, duration: "3:45", sizeMB: 5, kbps: 320 },
  { id: "s2", title: "Canción B", artist: "Artista Y", price: 0.99, duration: "4:10", sizeMB: 6, kbps: 256 },
  { id: "s3", title: "Canción C", artist: "Artista X", price: 1.49, duration: "2:50", sizeMB: 4, kbps: 320 },
];

export const vinyls = [
  { id: "v1", name: "Vinilo One", artist: "Artista X", year: 1978, price: 45.0, stock: 2, songs: ["s1","s3"], cover: "" },
  { id: "v2", name: "Vinilo Two", artist: "Artista Y", year: 1985, price: 55.0, stock: 1, songs: ["s2"], cover: "" },
];

export const users = [
  { id: "u1", name: "Cliente Demo", email: "cliente@test.com", purchases: 0, role: "buyer" },
  { id: "p1", name: "Proveedor Demo", email: "proveedor@test.com", role: "provider" },
];
