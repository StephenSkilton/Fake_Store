import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Categories from "./src/Screens/Categories";
import Products from "./src/Screens/Products"
import Product_Details from "./src/Screens/Product_Details"
import Cart from "./src/Screens/Cart"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { Ionicons } from "@expo/vector-icons";
import { Provider } from 'react-redux';
import { store } from './src/Cart/store';
import { useSelector } from 'react-redux';
import { View,Text } from "react-native";


const Stack = createStackNavigator()
const Tab = createBottomTabNavigator();
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown:false}} >
      <Stack.Screen name="Categories" component={Categories} />
      <Stack.Screen name="Products" component={Products} />
      <Stack.Screen name="Product_Details" component={Product_Details} />
    </Stack.Navigator>
  );
}

function MyTabs() {

  const cartItems = useSelector((state) => state.cart.items);
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0); // Calculate the total quantity of items in the cart

  return (
    <Tab.Navigator
      screenOptions={({ route,}) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === "Products") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Cart") {
            iconName = focused ? "cart" : "cart-outline";
          }

       
          return (
            <View style={{ position: 'relative' }}>
              <Ionicons name={iconName} size={size} color={color} />
              {route.name === 'Cart' && cartItemCount > 0 && (
                <View
                  style={{
                    position: 'absolute',
                    right: -5,
                    top: -5,
                    backgroundColor: 'tomato',
                    borderRadius: 10,
                    paddingHorizontal: 6,
                    paddingVertical: 2,
                    minWidth: 18,
                    height: 18,
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 10,
                  }}
                >
                  <Text style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}>
                    {cartItemCount}
                  </Text>
                </View>
              )}
            </View>
          );
        },
      })}
      tabBarOptions={{
        activeTintColor: "tomato",
        inactiveTintColor: "gray",
      }}
     
    >
      <Tab.Screen name="Products" component={HomeStack} options={{ headerShown: false }}  />
      <Tab.Screen name="Cart" component={Cart} screenOptions={{ headerShown: false }} />
    </Tab.Navigator>
  );
}


export default function App(){       
  return(
    <Provider store={store}>
    <NavigationContainer>
    <MyTabs />
  </NavigationContainer>
  </Provider>
    
  )
}

