import { createSlice } from '@reduxjs/toolkit';

const CART_STORAGE_KEY = 'customerCart';

const loadCarts = () => {
  try {
    const carts = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    return carts && typeof carts === 'object' && !Array.isArray(carts) ? carts : {};
  } catch {
    return {};
  }
};

const initialState = loadCarts();

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { owner, product } = action.payload;
      const items = state[owner] ?? [];
      const existing = items.find((item) => item.id === product.id);

      if (existing) {
        existing.quantity = Math.min(existing.quantity + 1, Number(product.stock) || existing.quantity + 1);
      } else {
        items.push({
          id: product.id,
          name: product.name,
          category: product.category,
          price: Number(product.price),
          stock: Number(product.stock),
          imageUrl: product.imageUrl ?? '',
          quantity: 1,
        });
      }
      state[owner] = items;
    },
    incrementCartItem: (state, action) => {
      const { owner, productId } = action.payload;
      const item = state[owner]?.find((cartItem) => cartItem.id === productId);
      if (item && item.quantity < item.stock) item.quantity += 1;
    },
    decrementCartItem: (state, action) => {
      const { owner, productId } = action.payload;
      const item = state[owner]?.find((cartItem) => cartItem.id === productId);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    removeFromCart: (state, action) => {
      const { owner, productId } = action.payload;
      if (state[owner]) {
        state[owner] = state[owner].filter((item) => item.id !== productId);
      }
    },
    clearCart: (state, action) => {
      delete state[action.payload.owner];
    },
  },
});

export const {
  addToCart,
  incrementCartItem,
  decrementCartItem,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
