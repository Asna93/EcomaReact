import { createSlice } from '@reduxjs/toolkit';

// Get user from localStorage if exists
const userFromStorage = localStorage.getItem('user')
  ? JSON.parse(localStorage.getItem('user'))
  : null;

const initialState = {
  user: userFromStorage,
  isAuthenticated: !!userFromStorage,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
      state.error = null;
      // Save to localStorage
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
      state.user = null;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      // Remove from localStorage
      localStorage.removeItem('user');
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  clearError,
} = authSlice.actions;

export default authSlice.reducer;

// Thunk for login (async action)
export const loginUser = (credentials) => async (dispatch) => {
  try {
    dispatch(loginStart());
    
    // Simulated API call (replace with real API)
    // For demo purposes, accept any email/password
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Mock user data
    const userData = {
      id: 1,
      name: credentials.name || 'User',
      email: credentials.email,
      token: 'fake-jwt-token-' + Date.now(),
    };
    
    dispatch(loginSuccess(userData));
    return { success: true };
  } catch (error) {
    dispatch(loginFailure(error.message || 'Login failed'));
    return { success: false, error: error.message };
  }
};

// Thunk for register
export const registerUser = (userData) => async (dispatch) => {
  try {
    dispatch(loginStart());
    
    // Simulated API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const user = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      token: 'fake-jwt-token-' + Date.now(),
    };
    
    dispatch(loginSuccess(user));
    return { success: true };
  } catch (error) {
    dispatch(loginFailure(error.message || 'Registration failed'));
    return { success: false, error: error.message };
  }
};