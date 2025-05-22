import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, clearCart, increaseQuantity, decreaseQuantity } from '../Cart/cartSlice';
import { addToServerCart } from '../API/CartApi';
import { handleCreateOrder } from '../API/OrdersAPI';
import Ionicons from "react-native-vector-icons/Ionicons";

// Function to fetch product details from API
const fetchProductDetails = async (prodID) => {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${prodID}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching product details:", error);
    return null;
  }
};

export default function Cart({ navigation }) {
  const cartItems = useSelector(state => state.cart.items); // [{ id, quantity }]
  const dispatch = useDispatch();
  const authToken = useSelector((state) => state.auth.authToken);

  const [detailedCartItems, setDetailedCartItems] = useState([]);

  useEffect(() => {
    const fetchDetails = async () => {
      const enriched = await Promise.all(
        cartItems.map(async (item) => {
          const details = await fetchProductDetails(item.id);
          return details ? { ...details, quantity: item.quantity } : null;
        })
      );
      setDetailedCartItems(enriched.filter(Boolean)); // remove nulls if fetch fails
    };

    if (cartItems.length > 0) {
      fetchDetails();
    } else {
      setDetailedCartItems([]);
    }
  }, [cartItems]);

  const handleRemoveFromCart = (id) => {
    dispatch(removeFromCart(id));
    addToServerCart(cartItems, authToken)
 
  };

  const handleIncreaseQuantity = (id) => {
    dispatch(increaseQuantity(id));
    addToServerCart(cartItems, authToken)
 
  };

  const handleDecreaseQuantity = (id) => {
    dispatch(decreaseQuantity(id));
    addToServerCart(cartItems, authToken)

  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleOrder = () => {
    const total = cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
    handleCreateOrder(total, cartItems, authToken)
      .then(() => {
        dispatch(clearCart());
    
      });
  };

  const total = cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.text2}>Shopping Cart</Text>
      </View>

      {detailedCartItems.length > 0 && (
        <View style={styles.totalContainer}>
          <Text style={styles.totalText}>Total: ${total}</Text>
          <Text style={styles.totalText}>Items: {cartItemCount}</Text>
        </View>
      )}

      {detailedCartItems.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty.</Text>
      ) : (
        <FlatList
          data={detailedCartItems}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.cartItem}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <View style={styles.textContainer}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemPrice}>${item.price}</Text>
                <View style={styles.quantityContainer}>
                  <TouchableOpacity onPress={() => handleDecreaseQuantity(item.id)}>
                    <Ionicons name="remove-circle" size={20} color={"red"} />
                  </TouchableOpacity>
                  <Text style={styles.quantityText}> Quantity: {item.quantity} </Text>
                  <TouchableOpacity onPress={() => handleIncreaseQuantity(item.id)}>
                    <Ionicons name="add-circle" size={20} color={"green"} />
                  </TouchableOpacity>
                </View>
                <TouchableOpacity style={styles.removeButton} onPress={() => handleRemoveFromCart(item.id)}>
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}

      {cartItems.length > 0 && (
        <>
          <TouchableOpacity style={styles.checkoutButtonButton} onPress={handleOrder}>
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.checkoutButtonButton, { backgroundColor: 'gray' }]} onPress={handleClearCart}>
            <Text style={styles.checkoutText}>Clear Cart</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  box: {
    width: "90%",
    height: 75,
    borderWidth: 2,
    borderColor: "black",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    padding: 20,
    margin: 10,
    backgroundColor: "#2596be",
  },
  text2: {
    fontSize: 25,
    fontWeight: "bold",
    color: "white",
  },
  emptyText: {
    fontSize: 18,
    color: '#888',
    textAlign: 'center',
    marginTop: 50,
  },
  cartItem: {
    flexDirection: 'row',
    padding: 15,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 10,
    borderRadius: 10,
    borderColor: '#ccc',
  },
  image: {
    width: 80,
    height: 80,
    marginRight: 15,
    borderRadius: 8,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 5,
  },
  itemPrice: {
    fontSize: 16,
    color: '#555',
    marginBottom: 10,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  quantityText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 10,
  },
  removeButton: {
    backgroundColor: '#e74c3c',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  removeText: {
    color: 'white',
    fontWeight: 'bold',
  },
  totalContainer: {
    padding: 15,
    width: '100%',
    height: 60,
    borderRadius: 5,
    backgroundColor: '#03c6fc',
    flexDirection: 'row',
    justifyContent: "space-between",
    marginBottom: 10,
  },
  totalText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  checkoutButtonButton: {
    backgroundColor: 'blue',
    paddingVertical: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  checkoutText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
