import { StyleSheet, Text, View,ScrollView,Button,Image,TouchableOpacity,ActivityIndicator } from 'react-native';
import { useState,useEffect } from 'react';
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Ionicons from "react-native-vector-icons/Ionicons"
import { useDispatch,useSelector } from 'react-redux';
import { addToCart } from '../Cart/cartSlice';
import {addToServerCart } from '../API/CartApi';



export default function Product_Details({ route,navigation }){       
    const { id } = route.params;
    const [product,setProduct]=useState([]);
    const [isLoading, setLoading] = useState(true);
    const authToken = useSelector((state) => state.auth.authToken);
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);

    useEffect(()=>{
       fetchData();
    },[])

    const fetchData = async()=>{
      try {
        let response = await fetch(`https://fakestoreapi.com/products/${id}`);
        let json = await response.json();
        setProduct(json);
        } catch (error) {
        console.error(error);
        } finally {
        setLoading(false);
        }
        };
    useEffect(() => {
    if (cartItems.length > 0) {
      addToServerCart(cartItems, authToken)
        .then((response) => {
          console.log('Cart updated on server:', response);
        })
        .catch((error) => {
          console.error('Error updating cart on server:', error);
        });
    }
  }, [cartItems]); 
    const handleAddToCart = () => {
  const cartItem = {
    id: product.id,
    price: product.price,
    
  };

  console.log('Adding to cart:', cartItem); // Check the cart item

  // Dispatch the action to add the item to the Redux store
  dispatch(addToCart(cartItem));
  const updatedCart = cartItems;

  // Sync the updated cart with the server (this is optional based on your use case)
  addToServerCart(updatedCart, authToken)
    .then((response) => {
      console.log('Cart updated on server:', response);
      alert('Cart updated successfully!');
    })
    .catch((error) => {
      console.error('Error updating cart on server:', error);
      alert('Failed to update cart');
    });
};
  
    return(


<ScrollView>
  <View style={styles.box}>
       <Text style={styles.text2}>Product Details</Text>
   </View>
<Image source={{ uri: product.image }} style={styles.image}/>
<Text style={styles.text}>{product.title}</Text>
<View style={styles.listContainer2}>
<Text> Rate 2.9 Count:250   Price ${product.price}</Text>
</View>
     {isLoading ?(
        <View style={styles.loadingContainer}>
          <ActivityIndicator/>
          </View>):(<Text></Text>)}


<View style={styles.addFixToText}>
         <TouchableOpacity style={styles.saveButton} onPress={navigation.goBack}>
                <Ionicons name="backspace" size={15} color={"white"}/>
                <Text style={styles.buttonText}>Back</Text>
                </TouchableOpacity>
           <TouchableOpacity style={styles.saveButton} onPress={handleAddToCart}  >
                  <Ionicons name="cart" size={15} color={"white"}/>
                  <Text style={styles.buttonText}>Add to Cart</Text>
                  </TouchableOpacity>
      </View>
      <Text style={styles.text}>Description:</Text>
      <View style={styles.listContainer}>
      <Text>{product.description}</Text>
      </View>


</ScrollView>
 
    
    )
    
  }


  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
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
  
    text: {
      fontSize: 25,
      fontWeight: "bold",
      color: "black",
    },
  
    text2: {
      fontSize: 25,
      fontWeight: "bold",
      color: "white",
    },
  
    listContainer2: {
      width: "80%",
      height: 60,
      borderWidth: 1,
      borderColor: "black",
      padding: 20,
      backgroundColor: "blue",
      alignItems: "center",
      margin: 10,
      borderRadius: 5,
    },
  
    listContainer: {
      width: "80%",
      height: '50%',
      borderWidth: 1,
      borderColor: "black",
      padding: 20,
      backgroundColor: "gray",
      alignItems: "center",
      margin: 10,
      borderRadius: 5,
    },
  
    saveButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#02ccc5",
      padding: 10,
      borderRadius: 5,
      marginVertical: 5,
      width: "45%",
    },
  
    buttonText: {
      color: "#fff",
      fontSize: 16,
      marginLeft: 10,
    },
  
    addFixToText: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 30,
    },
  
    image: {
      width: "100%",
      height: 200,
      borderRadius: 10,
      marginBottom: 16,
      resizeMode: "contain",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.8,
      shadowRadius: 4,
      elevation: 5,
    },
  
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
  });