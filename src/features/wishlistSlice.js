import { createSlice } from '@reduxjs/toolkit';

const WISHLIST_STORAGE_KEY = 'customerWishlist';

const loadWishlists = () => {
  try {
    const wishlists = JSON.parse(localStorage.getItem(WISHLIST_STORAGE_KEY));
    return wishlists && typeof wishlists === 'object' && !Array.isArray(wishlists)
      ? wishlists
      : {};
  } catch {
    return {};
  }
};

const initialState = loadWishlists();

export const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const { owner, product } = action.payload;
      const items = state[owner] ?? [];
      const exists = items.some((item) => item.id === product.id);
      state[owner] = exists
        ? items.filter((item) => item.id !== product.id)
        : [...items, product];
    },
  },
});

export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
