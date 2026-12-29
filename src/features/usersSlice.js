import { createSlice } from '@reduxjs/toolkit'

const loadUsers = () => {
  try {
    const users = JSON.parse(localStorage.getItem('usersdata'));
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
};

const initialState = loadUsers();

export const usersSlice = createSlice({
  name: 'usersdata',
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.push(action.payload)
    },
    removeUser:(state, action) => {
      state.shift(action.payload)
    },
  }
})

// Action creators are generated for each case reducer function
export const { addUser, removeUser } = usersSlice.actions

export default usersSlice.reducer;