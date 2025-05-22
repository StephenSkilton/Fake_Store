import { createSlice } from '@reduxjs/toolkit';
import { addToServerCart, updateCartItemQuantity, removeFromServerCart, clearServerCart } from '../API/CartApi';


const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existing = state.items.find(item => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
 
      
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      // Get authToken from Redux state
    
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find(item => item.id === action.payload);
      if (item) {
        item.quantity += 1;
        // Get authToken from Redux state
        

        
      }
    },
    decreaseQuantity: (state, action) => {
      const item = state.items.find(item => item.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
        // Get authToken from Redux state
   

       
      } else {
        state.items = state.items.filter(item => item.id !== action.payload);
        // Get authToken from Redux state
        const authToken = useSelector((state) => state.auth.authToken);

       
      }
    },
    clearCart: (state) => {
      state.items = [];
      // Get authToken from Redux state
     

      
    },
  },
});

export const { addToCart, removeFromCart, clearCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;
