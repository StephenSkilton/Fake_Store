import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Categories from "./src/Screens/Categories";
import Products from "./src/Screens/Products"
import Product_Details from "./src/Screens/Product_Details"
import Cart from "./src/Screens/Cart"
import Login from "./src/Screens/Login"
import SignUp from "./src/Screens/SignUp"
import User from "./src/Screens/User"
import Orders from "./src/Screens/Orders";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { Ionicons } from "@expo/vector-icons";
import { Provider } from 'react-redux';
import { store } from './src/Cart/store';
import { useSelector } from 'react-redux';
import { View,Text } from "react-native";
import { selectNewOrdersCount } from "./src/Cart/ordersSlice";
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from "react";


SplashScreen.preventAutoHideAsync(); // 👈 prevent auto-hiding

const Stack = createStackNavigator()
const Tab = createBottomTabNavigator();
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown:false}} >
      <Stack.Screen name="Categories" component={Categories} />
      <Stack.Screen name="Products" component={Products} />
      <Stack.Screen name="Product_Details" component={Product_Details} />
      <Stack.Screen name="User" component={User} />
    </Stack.Navigator>
  );
}

function UserTabScreen() {
  const loggedIn = useSelector((state) => state.auth.loggedIn);
  return loggedIn ? <User /> : <LoginStack />;
}

function LoginStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown:false}} >
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="SignUp" component={SignUp} />
    </Stack.Navigator>
  );
}
function MyTabs() {
  const loggedIn = useSelector((state) => state.auth.loggedIn);
  const cartItems = useSelector((state) => state.cart.items);
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0); // Calculate the total quantity of items in the cart
  const newOrdersCount = useSelector(selectNewOrdersCount);

  return (
    <Tab.Navigator
    initialRouteName="User"
      screenOptions={({ route,}) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === "Products") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Cart") {
            iconName = focused ? "cart" : "cart-outline";
          }

          else if (route.name ==="User"){
            iconName=focused ? "home" : "home-outline";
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
      <Tab.Screen name="Products" component={HomeStack}  listeners={({ navigation }) => ({
    tabPress: (e) => {
      const state = store.getState();
      if (!state.auth.loggedIn) {
        e.preventDefault();
        alert("Please log in continue.");
      }
    },
  })} options={{ headerShown: false }}  />
      <Tab.Screen name="Cart" component={Cart}  listeners={({ navigation }) => ({
    tabPress: (e) => {
      const state = store.getState();
      if (!state.auth.loggedIn) {
        e.preventDefault();
        alert("Please log in to continue.");
      }
    },
  })} screenOptions={{ headerShown: false }} />  
   
<Tab.Screen 
  name="User" 
  component={UserTabScreen} 
  options={{ headerShown: false }}
  
/>
    <Tab.Screen name="Orders" component={Orders}  options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="shopping-cart" size={size} color={color} />
          ),
          tabBarLabel: 'Orders',
          tabBarBadge: loggedIn && newOrdersCount > 0 ? newOrdersCount : null, // Show badge if there are new orders
        }} listeners={({ navigation }) => ({
    tabPress: (e) => {
      const state = store.getState();
      if (!state.auth.loggedIn) {
        e.preventDefault();
        alert("Please log in to view your orders.");
      }
    },
  })} screenOptions={{ headerShown: false }} />
    </Tab.Navigator>
  );
}


export default function App(){     
  useEffect(() => {
    const prepare = async () => {
      // Wait a few seconds
      console.log("Preparing splash screen...");
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Then hide the splash screen
      console.log("Hiding splash screen...");
      await SplashScreen.hideAsync();
    };

    prepare();
  }, []);

  return(
    <Provider store={store}>
    <NavigationContainer>
     <AppNavigator/>
  </NavigationContainer>
  </Provider>
    
  )
}
function AppNavigator() {
return <MyTabs />;
}

