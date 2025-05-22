import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../Cart/cartSlice';
import authReducer from '../LoggedIn/authSlice'; // Path to your authSlice
import orderReducer from '../Cart//ordersSlice'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    orders:orderReducer
  },
});