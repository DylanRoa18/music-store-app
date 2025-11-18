// Helpers para persistir carrito, auth, órdenes
export const getFromStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
export const setToStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};
