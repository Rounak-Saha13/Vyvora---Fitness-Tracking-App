import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentUser: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      const user = { ...action.payload.user };
      delete user.password;
      state.currentUser = user;
      localStorage.setItem("vyvora-app-token", action.payload.token);
    },
    updateProfile: (state, action) => {
      if (state.currentUser) {
        const user = { ...state.currentUser, ...action.payload };
        delete user.password;
        state.currentUser = user;
      }
    },
    logout: (state) => {
      state.currentUser = null;
      localStorage.removeItem("vyvora-app-token");
    },
  },
});

export const { loginSuccess, updateProfile, logout } = userSlice.actions;

export default userSlice.reducer;
