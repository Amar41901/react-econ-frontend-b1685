import { configureStore } from '@reduxjs/toolkit';
import usersliceReducer from '../features/usersSlice';

export const store = configureStore({
  reducer: {
    usersdata:usersliceReducer
  }
});

store.subscribe(() => {
  const users = store.getState().usersdata;

  try {
    localStorage.setItem('usersdata', JSON.stringify(users));
  } catch {
    // The app can continue in memory if local storage is unavailable.
  }
});