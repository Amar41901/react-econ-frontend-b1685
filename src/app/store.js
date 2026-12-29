import { configureStore } from '@reduxjs/toolkit';
import usersliceReducer from '../features/usersSlice';
import productsReducer from '../features/productsSlice';

export const store = configureStore({
  reducer: {
    usersdata: usersliceReducer,
    products: productsReducer,
  }
});

store.subscribe(() => {
  const users = store.getState().usersdata;
  const products = store.getState().products;

  try {
    localStorage.setItem('usersdata', JSON.stringify(users));
    localStorage.setItem('products', JSON.stringify(products));
  } catch {
    // The app can continue in memory if local storage is unavailable.
  }
});