// ordersSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orders: [],
  newOrdersCount: 0,  // Add a count for new orders
};



// Reducer that updates the state based on the action
const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrders(state, action) {
      state.orders = action.payload;
      state.newOrdersCount = action.payload.filter(
        (order) => order.is_paid === 0 && order.is_delivered === 0
      ).length;
    },
    updateOrderInRedux(state, action) {
      const updatedOrder = action.payload;
      const orderIndex = state.orders.findIndex(order => order.id === updatedOrder.orderId);
      if (orderIndex !== -1) {
        // Update the specific order
        state.orders[orderIndex] = {
          ...state.orders[orderIndex],
          is_paid: updatedOrder.isPaid,
          is_delivered: updatedOrder.isDelivered,
        };
        // Recalculate the newOrdersCount
        state.newOrdersCount = state.orders.filter(
          (order) => order.is_paid === 0 && order.is_delivered === 0
        ).length;
      }
    },
  },
});

export const selectNewOrdersCount = (state) => {
  return state.orders.orders.filter(
    (order) => order.is_paid === 0 && order.is_delivered === 0
  ).length;
};

export const { setOrders, updateOrderInRedux } = ordersSlice.actions;

export default ordersSlice.reducer;