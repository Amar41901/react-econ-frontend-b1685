import { createSlice } from '@reduxjs/toolkit';

const PRODUCTS_STORAGE_KEY = 'products';

const loadProducts = () => {
  try {
    const products = JSON.parse(localStorage.getItem(PRODUCTS_STORAGE_KEY));
    return Array.isArray(products) ? products : [];
  } catch {
    return [];
  }
};

const initialState = loadProducts();

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.unshift(action.payload);
    },
    updateProduct: (state, action) => {
      const index = state.findIndex((product) => product.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
    deleteProduct: (state, action) => {
      return state.filter((product) => product.id !== action.payload);
    },
  },
});

export const { addProduct, updateProduct, deleteProduct } = productsSlice.actions;
export default productsSlice.reducer;
