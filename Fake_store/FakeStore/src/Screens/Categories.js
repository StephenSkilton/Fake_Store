import { StyleSheet, Text, View,ScrollView,Button, Pressable,ActivityIndicator } from 'react-native';
import { useState,useEffect } from 'react';
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { TouchableOpacity } from 'react-native-gesture-handler';


export default function Categories({navigation}){       
    const [categories,setCategories]=useState([]);
    const [isLoading, setLoading] = useState(true);
    const navigateToProducts = (category) => {
      navigation.navigate("Products", { category });
  };
  const fetchData = async()=>{
    try {
      let response = await fetch('https://fakestoreapi.com/products/categories');
      let json = await response.json();
      setCategories(json);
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
      <Text style={styles.text2}>Categories</Text>
  </View>
<ScrollView contentContainerStyle={{ paddingHorizontal: 20 }}>
       {isLoading ?(
          <View style={styles.loadingContainer}>
            <ActivityIndicator/>
            </View>):(<Text></Text>)}
        {categories.map((category, index) => (
          <Pressable
            key={index}
            
            onPress={() => navigateToProducts(category)}
            style={styles.listContainer}
          >
            <Text style={styles.text}>{category}</Text>
          </Pressable>
        ))}
      </ScrollView>


</View>
 
    
    )
    
  }


  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      alignItems: "center",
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
      color: "blue",
      textAlign: "center",
    },
  
    text2: {
      fontSize: 25,
      fontWeight: "bold",
      color: "white",
      textAlign: "center",
    },
  
    listContainer: {
      width: 300,
      height: 80,
      borderWidth: 1,
      borderColor: "black",
      padding: 20,
      backgroundColor: "gray",
      justifyContent: "center",
      alignItems: "center",
      margin: 10,
      borderRadius: 5,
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
  