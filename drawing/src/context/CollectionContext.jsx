import {
  createContext, useCallback, useContext,
  useEffect, useMemo, useState
} from 'react';

const CollectionContext = createContext(null);
const storageKey = 'drawing_collection_v2';

function normalizeArtwork(item) {
  if (!item?.id) return null;

  return {
    id: item.id,
    title: item.title || '',
    description: item.description || '',
    technique: item.technique || '',
    price: item.price ?? 0,
    currency: item.currency || 'AZN',
    widthCm: item.widthCm ?? null,
    heightCm: item.heightCm ?? null,
    yearCreated: item.yearCreated ?? null,
    isOriginal: item.isOriginal ?? null,
    imageUrls: Array.isArray(item.imageUrls) ? [...item.imageUrls] : [],
    status: item.status || '',
    createdAt: item.createdAt ?? null,
    updatedAt: item.updatedAt ?? null
  };
}

function isSold(item) {
  return String(item?.status || '').toLowerCase() === 'sold';
}

function readCollection() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '{}');

    const favorites = Array.isArray(stored?.favorites)
      ? stored.favorites.map(normalizeArtwork).filter(Boolean)
      : [];

    const cart = Array.isArray(stored?.cart)
      ? stored.cart.map(normalizeArtwork).filter(item => item && !isSold(item))
      : [];

    return { favorites, cart };
  } catch {
    return {
      favorites: [],
      cart: []
    };
  }
}

export function CollectionProvider({ children }) {
  const [state, setState] = useState(readCollection);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      return;
    }
  }, [state]);

  const toggleFavorite = useCallback(item => {
    const artwork = normalizeArtwork(item);

    if (!artwork) return;

    setState(previous => {
      const exists = previous.favorites.some(x => x.id === artwork.id);

      return {
        ...previous,
        favorites: exists
          ? previous.favorites.filter(x => x.id !== artwork.id)
          : [...previous.favorites, artwork]
      };
    });
  }, []);

  const addCart = useCallback(item => {
    const artwork = normalizeArtwork(item);

    if (!artwork || isSold(artwork))
      return false;

    setState(previous => {
      const alreadyExists = previous.cart.some(x => x.id === artwork.id);

      if (alreadyExists) return previous;

      return {
        ...previous,
        cart: [...previous.cart, artwork]
      };
    });

    return true;
  }, []);

  const removeCart = useCallback(id => {
    setState(previous => ({
      ...previous,
      cart: previous.cart.filter(artwork => artwork.id !== id)
    }));
  }, []);

  const clearCart = useCallback(() => {
    setState(previous => ({
      ...previous,
      cart: []
    }));
  }, []);

  const clearFavorites = useCallback(() => {
    setState(previous => ({
      ...previous,
      favorites: []
    }));
  }, []);

  const isFavorite = useCallback(
    id => state.favorites.some(artwork => artwork.id === id),
    [state.favorites]
  );

  const inCart = useCallback(
    id => state.cart.some(artwork => artwork.id === id),
    [state.cart]
  );

  const value = useMemo(() => ({
    favorites: state.favorites,
    cart: state.cart,
    toggleFavorite,
    addCart,
    removeCart,
    clearCart,
    clearFavorites,
    isFavorite,
    inCart
  }), [
    state.favorites,
    state.cart,
    toggleFavorite,
    addCart,
    removeCart,
    clearCart,
    clearFavorites,
    isFavorite,
    inCart
  ]);

  return (
    <CollectionContext.Provider value={value}>
      {children}
    </CollectionContext.Provider>
  );
}

export function useCollection() {
  const context = useContext(CollectionContext);

  if (!context)
    throw new Error('useCollection must be used inside CollectionProvider');

  return context;
}