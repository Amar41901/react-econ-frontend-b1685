import { configureStore } from '@reduxjs/toolkit';
import usersliceReducer from '../features/usersSlice';

export const store = configureStore({
  reducer: {
    usersdata:usersliceReducer
  }
})