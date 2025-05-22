import { Alert } from 'react-native';
import { setOrders,updateOrderInRedux } from '../Cart/ordersSlice';

// OrdersAPI.js
export const handleOrders = async (authToken, dispatch) => {
  try {
    const response = await fetch('http://10.0.2.2:3000/orders/all', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      },
    });

    if (response.ok) {
      const data = await response.json(); // Only parse the response once
      const ordersWithParsedItems = data.orders.map((order) => ({
        ...order,
        order_items: typeof order.order_items === 'string' ? JSON.parse(order.order_items) : order.order_items,
      }));
      
      dispatch(setOrders(ordersWithParsedItems));
    } else {
      const errorData = await response.json(); // Parse error data if available
      Alert.alert('Unable to fetch orders', errorData.message || 'An error occurred');
    }
  } catch (error) {
    Alert.alert('Error', 'There was an error connecting to the server.');
    console.error(error);
  }
};

export const handleUpdateOrder = async (orderId,isPaid,isDelivered, authToken,dispatch) => {

  try {
   

    const response = await fetch('http://10.0.2.2:3000/orders/updateorder', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        orderID:orderId,
        isPaid:isPaid,
        isDelivered:isDelivered
      }),
    });
    

    const data = await response.json();

    if (response.ok) {
     console.log('log')
       dispatch(updateOrderInRedux({ orderId, isPaid, isDelivered}));
    } else {
      Alert.alert('Error', data.message || 'Failed to update the order.');
    }
  } catch (error) {
    Alert.alert('Error', 'There was an error connecting to the server.');
    console.error(error);
  } 
};


export const handleCreateOrder = async (total,cart, authToken) => {
  if (!Array.isArray(cart)) {
    console.error('Expected cart to be an array, but got:', cart);
    return;
  }
  
  try {
     const modifiedCart = cart.map(item => ({
      ...item,
      prodID: item.id,  // Rename 'id' to 'prodID'
      id: undefined,     // Remove the original 'id' field
    }));
    const response = await fetch('http://10.0.2.2:3000/orders/neworder', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        total_price:total,
        items:modifiedCart
      }),
    });

   

    if (response.ok) {
       const data = await response.json();
        console.log('Order created successfully:', data);
      
      //handleOrders();
   return data; 


  } 
  else {
    const errorData = await response.json();
      Alert.alert('Error', data.message || 'Failed to update the order.');
      
     
    } 
    }catch (error) {
    Alert.alert('Error', 'There was an error connecting to the server.');
    console.error(error);
  } finally {
   
  }
};

