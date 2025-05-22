import { createSlice } from '@reduxjs/toolkit';

// Initial state for the authentication
const initialState = {
 
  authToken: null,
  loggedIn: false,
   user: null,
};

// Create slice for authentication
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Login action to store user information
    login(state, action) {
     
      state.authToken = action.payload.authToken;
      state.loggedIn = true;
      state.user = action.payload.user;
    },
    // Logout action to reset user information
    logout(state) {
      state.user = null;
      state.authToken = null;
      state.loggedIn = false;
    },
    updateUserName: (state, action) => {
  if (state.user) {
    state.user.name = action.payload.name;
  }
},
  },
});

// Export actions
export const { login, logout,updateUserName } = authSlice.actions;

// Export the reducer
export default authSlice.reducer;
