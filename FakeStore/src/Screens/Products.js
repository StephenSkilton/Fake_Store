import { StyleSheet, Text, View,ScrollView,Button, Pressable,Image,FlatList,TouchableOpacity,ActivityIndicator } from 'react-native';
import { useState,useEffect } from 'react';
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Ionicons from "react-native-vector-icons/Ionicons"


export default function Products({ route,navigation }){       
    const { category } = route.params;
    const [products,setProducts]=useState([]);
    const [isLoading, setLoading] = useState(true);
    const navigateToProduct = (productID) => {
      navigation.navigate("Product_Details", { id:productID });
    };
    const renderItem = ({ item }) => (
      <Pressable
        onPress={() => navigateToProduct(item.id)}
        style={styles.listContainer}
      >
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={styles.TextContainer}>
          <Text>{item.title}</Text>
          <Text>Price: ${item.price}</Text>
        </View>
      </Pressable>
    );

    const fetchData = async()=>{
      try {
        let response = await fetch(`https://fakestoreapi.com/products/category/${category}`);
        let json = await response.json();
        setProducts(json);
        } catch (error) {
        console.error(error);
        } finally {
        setLoading(false);
        }
        };
  
     
        useEffect(()=>{
          fetchData();
       },[])


    
    return(


<View style={styles.container}>
   <View style={styles.box}>
        <Text style={styles.text2}>Products</Text>
    </View>
<FlatList
        data={products} // List of products
        renderItem={renderItem} // How each item should be rendered
        keyExtractor={(item) => item.id.toString()} // Unique key for each item
        
      />
      {isLoading ?(
        <View style={styles.loadingContainer}>
          <ActivityIndicator/>
          </View>):(<Text></Text>)}
        <View>
        
           <TouchableOpacity style={styles.saveButton} onPress={navigation.goBack}>
                          <Ionicons name="backspace" size={15} color={"white"}/>
                          <Text style={styles.buttonText}>Back</Text>
                          </TouchableOpacity>
        </View>

         </View>
          


        )
  
 
  
    
  }


  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      alignItems: "center",
      justifyContent: "center",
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
  
    listContainer: {
      width: 300,
      height: 120,
      borderWidth: 1,
      borderColor: "black",
      borderRadius: 5,
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 10,
      marginBottom: 10,
    },
  
    image: {
      width: 80,
      height: "90%",
      marginRight: 10,
    },
  
    TextContainer: {
      flex: 1,
      justifyContent: "center",
      height: "100%",
    },
  
    saveButton: {
      flexDirection: "row",
      justifyContent: "center",
      backgroundColor: "#02ccc5",
      padding: 10,
      borderRadius: 5,
      marginVertical: 5,
      width: 120,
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
  
    buttonText: {
      color: "#fff",
      fontSize: 16,
      marginLeft: 10,
    },
  });