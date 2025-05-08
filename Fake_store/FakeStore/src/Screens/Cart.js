import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart, increaseQuantity, decreaseQuantity } from '../Cart/cartSlice'; 
import Ionicons from "react-native-vector-icons/Ionicons"

export default function Cart () {
  const cartItems = useSelector(state => state.cart.items); 
  const dispatch = useDispatch();
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleRemoveFromCart = (id) => {
    dispatch(removeFromCart(id));
  };

 
  const handleClearCart = () => {
    dispatch(clearCart()); 
  };
  
  const handleIncreaseQuantity = (id) => {
    dispatch(increaseQuantity(id)); 
  };

  
  const handleDecreaseQuantity = (id) => {
    dispatch(decreaseQuantity(id)); 
  };

  
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  return (
    <View style={styles.container}>
         <View style={styles.box}>
              <Text style={styles.text2}>Shopping Cart</Text>
          </View>
      {cartItems.length > 0 && (
        <View style={styles.totalContainer}>
          <Text style={styles.totalText}>Total: ${calculateTotal()}</Text>
          <Text style={styles.totalText}>Items: {cartItemCount}</Text>
        </View>
      )}

      {cartItems.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty.</Text>
      ) : (
        <FlatList
          data={cartItems}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.cartItem}>
              
              <Image source={{ uri: item.image }} style={styles.image} />
              
             
              <View style={styles.textContainer}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemPrice}>${item.price}</Text>

           
                <View style={styles.quantityContainer}>
                  <TouchableOpacity  
                    onPress={() => handleDecreaseQuantity(item.id)}
                  >
                    <Ionicons name="remove-circle" size={20} color={"red"}/>
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>     Quantity: {item.quantity}     </Text>
                  <TouchableOpacity 
                
                    onPress={() => handleIncreaseQuantity(item.id)}
                  >
                    <Ionicons name="add-circle" size={20} color={"green"}/>
                  </TouchableOpacity>
                </View>

                {/* Remove button */}
                <TouchableOpacity 
                  style={styles.removeButton} 
                  onPress={() => handleRemoveFromCart(item.id)}
                >
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}

    
      {cartItems.length > 0 && (
        <TouchableOpacity style={styles.checkoutButton}>
          <Text style={styles.checkoutText}>Checkout</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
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
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    alignItems: 'center',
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
  quantityButton: {
    backgroundColor: '#ddd',
    padding: 5,
    borderRadius: 5,
    marginHorizontal: 10,
  },
  quantityText: {
    fontSize: 18,
    fontWeight: 'bold',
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
    marginTop: 20,
    padding: 15,
    width:'90%',
    height:60,
    borderRadius:5,
    backgroundColor:'#03c6fc',
    flexDirection:'row',
    justifyContent: "space-between",
  },
  totalText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  checkoutButtonButton: {
    backgroundColor: 'blue',
    paddingVertical: 10,
    borderRadius: 5,
    marginTop: 20,
  },
  checkoutText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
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
  
});


