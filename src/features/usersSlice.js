import { createSlice } from '@reduxjs/toolkit'

const USERS_STORAGE_KEY = 'usersdata';
const ADMIN_SEED_STORAGE_KEY = 'adminSeeded';
const ADMIN_USER = {
  username: 'Admin',
  email: 'admin@gmail.com',
  password: 'Admin123',
  role: 'admin',
};

const loadUsers = () => {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY));
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
};

const seedAdminOnce = (users) => {
  try {
    if (localStorage.getItem(ADMIN_SEED_STORAGE_KEY) === 'true') {
      return users;
    }

    const hasAdmin = users.some(
      (user) =>
        typeof user.email === 'string'
        && user.email.toLowerCase() === ADMIN_USER.email.toLowerCase()
    );
    const seededUsers = hasAdmin ? users : [ADMIN_USER, ...users];

    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(seededUsers));
    localStorage.setItem(ADMIN_SEED_STORAGE_KEY, 'true');

    return seededUsers;
  } catch {
    return users;
  }
};

const initialState = seedAdminOnce(loadUsers());

export const usersSlice = createSlice({
  name: 'usersdata',
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.push(action.payload)
    },
    updateUser: (state, action) => {
      const index = state.findIndex(
        (user) => user.email.toLowerCase() === action.payload.originalEmail.toLowerCase()
      );

      if (index !== -1) {
        state[index] = {
          ...state[index],
          username: action.payload.username,
          email: action.payload.email,
          password: action.payload.password,
        };
      }
    },
    removeUser: (state, action) => {
      return state.filter(
        (user) => user.email.toLowerCase() !== action.payload.toLowerCase()
      );
    },
  }
})

// Action creators are generated for each case reducer function
export const { addUser, updateUser, removeUser } = usersSlice.actions

export default usersSlice.reducer;