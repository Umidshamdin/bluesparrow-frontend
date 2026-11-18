import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { artworks } from '../data/catalog.js';

const DrawingContext = createContext(null);

function loadStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

const getKey = (artwork) => `${artwork.category}:${artwork.id}`;

export function DrawingProvider({ children }) {
  const [favorites, setFavorites] = useState(() => loadStorage('drawing_favorites', []));
  const [cart, setCart] = useState(() => loadStorage('drawing_cart', []));
  const [demoUser, setDemoUser] = useState(() => loadStorage('drawing_demo_user', null));

  useEffect(() => {
    localStorage.setItem('drawing_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('drawing_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (demoUser) localStorage.setItem('drawing_demo_user', JSON.stringify(demoUser));
    else localStorage.removeItem('drawing_demo_user');
  }, [demoUser]);

  function isFavorite(artwork) {
    return favorites.includes(getKey(artwork));
  }

  function toggleFavorite(artwork) {
    const key = getKey(artwork);
    setFavorites((previous) => previous.includes(key)
      ? previous.filter((item) => item !== key)
      : [...previous, key]);
  }

  function addToCart(artwork) {
    const key = getKey(artwork);
    setCart((previous) => previous.includes(key) ? previous : [...previous, key]);
  }

  function removeFromCart(artwork) {
    setCart((previous) => previous.filter((key) => key !== getKey(artwork)));
  }

  function isInCart(artwork) {
    return cart.includes(getKey(artwork));
  }

  const favoriteArtworks = useMemo(() => artworks.filter((artwork) => favorites.includes(getKey(artwork))), [favorites]);
  const cartArtworks = useMemo(() => artworks.filter((artwork) => cart.includes(getKey(artwork))), [cart]);
  const cartTotal = useMemo(() => cartArtworks.reduce((sum, artwork) => sum + artwork.price, 0), [cartArtworks]);

  const value = {
    favorites,
    cart,
    demoUser,
    favoriteArtworks,
    cartArtworks,
    cartTotal,
    isFavorite,
    toggleFavorite,
    isInCart,
    addToCart,
    removeFromCart,
    clearCart: () => setCart([]),
    startDemoSession: (user) => setDemoUser(user),
    endDemoSession: () => setDemoUser(null),
  };

  return <DrawingContext.Provider value={value}>{children}</DrawingContext.Provider>;
}

export function useDrawing() {
  const context = useContext(DrawingContext);
  if (!context) throw new Error('DrawingProvider tapılmadı.');
  return context;
}
