import { configureStore } from '@reduxjs/toolkit';
import usersliceReducer from '../features/usersSlice';
import productsReducer from '../features/productsSlice';
import cartReducer from '../features/cartSlice';
import wishlistReducer from '../features/wishlistSlice';

export const store = configureStore({
  reducer: {
    usersdata: usersliceReducer,
    products: productsReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
  }
});

store.subscribe(() => {
  const users = store.getState().usersdata;
  const products = store.getState().products;
  const cart = store.getState().cart;
  const wishlist = store.getState().wishlist;

  try {
    localStorage.setItem('usersdata', JSON.stringify(users));
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('customerCart', JSON.stringify(cart));
    localStorage.setItem('customerWishlist', JSON.stringify(wishlist));
  } catch {
    // The app can continue in memory if local storage is unavailable.
  }
});