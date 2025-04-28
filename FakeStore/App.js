import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Home from "./src/Screens/Home";
import Products from "./src/Screens/Products"
import Product_Details from "./src/Screens/Product_Details"


const Stack = createStackNavigator()
export default function App(){       
  return(
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home'>
      <Stack.Screen name = "Home" component={Home} />
      <Stack.Screen name = "Products" component={Products} />
      <Stack.Screen name = "Product_Details" component={Product_Details} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

