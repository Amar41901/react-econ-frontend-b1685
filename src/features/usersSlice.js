import { createSlice } from '@reduxjs/toolkit'

// Define a type for the slice state
const initialState = [];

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