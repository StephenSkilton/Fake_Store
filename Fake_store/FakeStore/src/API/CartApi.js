import { addToCart } from "../Cart/cartSlice";

 



// Function to sync the entire cart with the server
export const addToServerCart = async (cart, authToken) => {
  console.log('Cart being sent:', cart);

  try {
    const response = await fetch('http://10.0.2.2:3000/cart', {
      method: 'PUT', 
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        items: cart,  // Send the entire cart items array
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
     
    }

    const data = await response.json();
    console.log('Cart updated on server:', data);
    return data;

  } catch (error) {
    console.error('Error syncing cart with server:', error);
    throw error;
  }
};




export const fetchCartFromServer = (authToken) => {
  return async (dispatch) => {
    try {
      const response = await fetch('http://10.0.2.2:3000/cart', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
      
        data.items.forEach(item => {
          dispatch(addToCart(item)); 
        });
      } else {
        console.error('Failed to fetch cart');
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };
};
