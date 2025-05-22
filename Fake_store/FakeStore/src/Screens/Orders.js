import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Button } from 'react-native';
import { useSelector,useDispatch } from 'react-redux';
import { handleOrders, handleUpdateOrder } from '../API/OrdersAPI';
import { useFocusEffect } from '@react-navigation/native';
import { setOrders } from '../Cart/ordersSlice';
import Ionicons from "react-native-vector-icons/Ionicons";

export default function Orders() {
  
  const [expandedSection, setExpandedSection] = useState(null); // Track expanded section
  const [expandedOrderId, setExpandedOrderId] = useState(null); // Track expanded order within a section
   const orders = useSelector((state) => state.orders.orders); // Access orders from Redux state
  const authToken = useSelector((state) => state.auth.authToken);
    const dispatch = useDispatch();
    console.log("Orders from Redux:", orders); // Check orders here

    const handleMarkAsPaid = async (orderId) => {
    // Set isPaid and isDelivered flags accordingly
    const isPaid = 1;
    const isDelivered = 0;

    // Call handleUpdateOrder with dispatch passed as argument
    handleUpdateOrder(orderId, isPaid, isDelivered, authToken, dispatch);
  };

   const handleMarkAsDelivered = async (orderId) => {
    // Set isPaid and isDelivered flags accordingly
    const isPaid = 1;
    const isDelivered = 1;

    // Call handleUpdateOrder with dispatch passed as argument
    handleUpdateOrder(orderId, isPaid, isDelivered, authToken, dispatch);
  };


  if (!Array.isArray(orders)) {
    console.error("Orders is not an array:", orders);
    return <Text>Error: Orders are not available or not in the correct format</Text>;
  }

  useFocusEffect(
    React.useCallback(() => {
      if (authToken) {
        handleOrders(authToken, dispatch); // Fetch orders when component is focused
      }
    }, [authToken, dispatch])
  );

  // Fetch orders when screen is focused or authToken changes
  useFocusEffect(
    React.useCallback(() => {
      if (authToken) {
        handleOrders(authToken, setOrders); 
      }
    }, [authToken])
  );

  // Toggle the expansion of a section (New Orders, Paid Orders, Delivered Orders)
  const toggleSection = (sectionName) => {
    setExpandedSection((prev) => (prev === sectionName ? null : sectionName));
  };

  // Toggle the expansion of an individual order
  const toggleOrder = (orderId) => {
    setExpandedOrderId((prevId) => (prevId === orderId ? null : orderId)); 
  };

  // Filter orders based on their status
  const newOrders = orders.filter((order) => order.is_paid === 0 && order.is_delivered === 0);
  const paidOrders = orders.filter((order) => order.is_paid === 1 && order.is_delivered === 0);
  const deliveredOrders = orders.filter((order) => order.is_delivered === 1);

  const newOrderCount= newOrders.length
  const paidOrdersCount = paidOrders.length
  const deliveredOrdersCount = deliveredOrders.length

  // Function to render each order
  const renderOrderItem = (item) => {
    const calculatedTotalPrice = Array.isArray(item.order_items)
    ? item.order_items.reduce((sum, orderItem) => {
        return sum + (orderItem.price * (orderItem.quantity || 1));
      }, 0)
    : item.order_items
    ? JSON.parse(item.order_items).reduce((sum, orderItem) => {
        return sum + (orderItem.price * (orderItem.quantity || 1));
      }, 0)
    : 0;
    return (
      <View style={styles.orderItem}>
        <TouchableOpacity onPress={() => toggleOrder(item.id)} style={styles.orderHeader}>
         <Text>{`Order ID: ${item.id}`}</Text>
          <Text>{`Total: $${calculatedTotalPrice}`}</Text>
          <Text>{`Items: ${
            Array.isArray(item.order_items)
              ? item.order_items.reduce((sum, item) => sum + (item.quantity || 1), 0)
              : item.order_items
              ? JSON.parse(item.order_items).reduce((sum, item) => sum + (item.quantity || 1), 0)
              : 0
          }`}</Text>
          <Ionicons
    name={expandedOrderId === item.id ? "chevron-up-outline" : "chevron-down-outline"}
    size={20}
    color="black"
    style={styles.caretIcon}
  />
        </TouchableOpacity>

        {/* Conditionally render expanded order details */}
        {expandedOrderId === item.id && (
          <View style={styles.expandedContainer}>
            <OrderItems order={item} />
            {item.is_paid === 0 && (
          <Button
            title="Pay"
            onPress={() => handleMarkAsPaid(item.id)}
          />
          
        )}

         {item.is_paid === 1 &&  item.is_delivered === 0 &&(
          <Button
            title="Received"
            onPress={() => handleMarkAsDelivered(item.id)}
          />
          
        )}
          </View>
        )}
        
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.box}>
      <Text style={styles.text2}>My Orders</Text>
</View>
      {/* New Orders Section */}
      <View style={styles.sectionContainer}>
        <View style={styles.titleContainer}>
        <TouchableOpacity onPress={() => toggleSection('newOrders')} style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>New Orders: {newOrderCount}</Text>
            <Ionicons
            name={expandedSection === 'newOrders' ? "caret-up-outline" : "caret-down-outline"}
            size={20}
            color="white"
            style={styles.caretIcon}
          />
        </TouchableOpacity>
        </View>
        <View >
        {expandedSection === 'newOrders' && (
          <FlatList
            data={newOrders}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => renderOrderItem(item)}
          >
          
            </FlatList>

        )}
        </View>
      </View>

      {/* Paid Orders Section */}
      <View style={styles.sectionContainer}>
        <View style={styles.titleContainer}>
        <TouchableOpacity onPress={() => toggleSection('paidOrders')} style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Paid Orders: {paidOrdersCount}</Text>
          <Ionicons
            name={expandedSection === 'paidOrders' ? "caret-up-outline" : "caret-down-outline"}
            size={20}
            color="white"
            style={styles.caretIcon}
          />
        </TouchableOpacity>
        </View>
        {expandedSection === 'paidOrders' && (
          <FlatList
            data={paidOrders}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => renderOrderItem(item)}
          />
        )}
      </View>

      {/* Delivered Orders Section */}
      <View style={styles.sectionContainer}>
        <View style={styles.titleContainer}>
        <TouchableOpacity onPress={() => toggleSection('deliveredOrders')} style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Delivered Orders: {deliveredOrdersCount}</Text>
            <Ionicons
            name={expandedSection === 'deliveredOrders' ? "caret-up-outline" : "caret-down-outline"}
            size={20}
            color="white"
            style={styles.caretIcon}
          />
        </TouchableOpacity>
        </View>
        {expandedSection === 'deliveredOrders' && (
          <FlatList
            data={deliveredOrders}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => renderOrderItem(item)}
          />
        )}
      </View>

      {/* If no orders in any section */}
      {newOrders.length === 0 && paidOrders.length === 0 && deliveredOrders.length === 0 && (
        <Text>No orders available.</Text>
      )}
    </View>
  );
};

// OrderItems Component - Renders the items of an order when expanded
const OrderItems = ({ order }) => {
  const [productDetails, setProductDetails] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    if (order.order_items) {
      try {
        const parsedItems = Array.isArray(order.order_items)
          ? order.order_items
          : typeof order.order_items === 'string'
          ? JSON.parse(order.order_items)
          : [];

        const fetchProducts = async () => {
          const products = await Promise.all(
            parsedItems.map(async (item) => {
              const product = await fetchProductDetails(item.prodID);
              return { ...item, ...product };
            })
          );
          setProductDetails(products);
          setLoadingProducts(false);
        };

        fetchProducts();
      } catch (error) {
        console.error("Error parsing order_items:", error);
        setLoadingProducts(false);
      }
    } else {
      setLoadingProducts(false);
    }
  }, [order]);

  const fetchProductDetails = async (prodID) => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${prodID}`);
      return await response.json();
    } catch (error) {
      console.error("Error fetching product details:", error);
      return null;
    }
  };

  if (loadingProducts) {
    return <Text>Loading products...</Text>;
  }

  return (
    <View>
      {productDetails.length > 0 ? (
        productDetails.map((product, index) => (
          <View key={index} style={styles.cartItem}>
            <Image source={{ uri: product.image }} style={styles.image} />
            <View style={styles.textContainer}>
              <Text style={styles.itemTitle}>{product.title}</Text>
              <Text style={styles.itemPrice}>${product.price} Quantity: {product.quantity}</Text>
            </View>
          </View>
        ))
      ) : (
        <Text>No products found for this order.</Text>
      )}
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  textContainer: {
  flex: 1,            // Take up remaining space
  justifyContent: 'center',
  
},
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  titleContainer:{
    alignItems:'center',
    borderRadius:5,
    backgroundColor:'#2596be',
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
  },
  orderItem: {
    marginBottom: 15,
    flexDirection: 'column',
  },
  cartItem: {
    flexDirection: 'row',
    padding: 15,
    borderWidth: 1,
    alignItems: 'center',
    backgroundColor:'white'
  },
  image: {
    width: 80,
    height: 80,
    marginRight: 15,
    borderRadius: 8,
  },
  itemTitle: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 5,
    flexShrink: 1,       // Allow shrinking to prevent overflow
  flexWrap: 'wrap', 
  },
  itemPrice: {
    fontSize: 16,
    color: '#555',
    marginBottom: 10,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  expandedContainer: {
    marginTop: 10,
    paddingLeft: 15,
    paddingRight: 15,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  updateButton: {
    padding: 10,
    backgroundColor: '#4CAF50',
    borderRadius: 5,
    width: '45%',
    alignItems: 'center',
    marginVertical: 5,
  },
  updateButtonText: {
    color: 'white',
    fontSize: 16,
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
  sectionHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingHorizontal: 10,
  paddingVertical: 8,
},

caretIcon: {
  marginLeft: 10,
},
});


