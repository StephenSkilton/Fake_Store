import { login } from '../LoggedIn/authSlice';
import { fetchCartFromServer } from '../API/CartApi';
import { handleOrders } from './OrdersAPI';
import { useDispatch } from 'react-redux';
import { Alert } from 'react-native';
import { updateUserName } from '../LoggedIn/authSlice';

export const handleUpdateUser = async (name,password,authToken,dispatch) => {

  try {
   

    const response = await fetch('http://10.0.2.2:3000/users/update', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        name:name,
        password:password,
       
      }),
    });
    

    const data = await response.json();

    if (response.ok) {
   
      dispatch(updateUserName({ name: data.name }));
     console.log('log')
     Alert.alert('Success','user has been updated')
    } else {
      Alert.alert('Error', data.message || 'Failed to update the user.');
    }
  } catch (error) {
    Alert.alert('Error', 'There was an error connecting to the server.');
    console.error(error);
  } 
};


 export const handleLogin = async (email, password, navigation, dispatch) => {
      // Basic validation
      
      try {
        // Make POST request to the backend with email and password
        const response = await fetch('http://10.0.2.2:3000/users/signin', {  // Replace with your actual backend URL
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),  // Send the entered email and password
        });
  
        const data = await response.json();
       
  
        // Handle different server responses
        if (response.ok) {
        const user = {
        id: data.id,
        name: data.name,
        email: data.email,
      };
      console.log(data.id)

       if (!data.id) {
        Alert.alert('Login Failed', 'Invalid Email or Password');
        return;
      }
          
          // If login is successful, navigate to the next screen or show success alert

          console.log("Auth Token:", data.token); // Log the token
        console.log("User ID:", data.id);
        const { id, token } = data;
          dispatch(login({ userID:id, authToken: token,user: user, }));
           dispatch(fetchCartFromServer(token));
           handleOrders(token, dispatch);
          Alert.alert('Login Success', 'You have logged in successfully!');
          
           return true;
          
        } else {
         
          Alert.alert('Login Failed', data.message || 'An error occurred');
        }
      } catch (error) {
        
        Alert.alert('Error', 'There was an error connecting to the server.');
        console.error(error);
      }
    };
    
export const handleSignUp = async (name, email, password) => {
    // Basic validation
    if (!email || !password || !name) {
      Alert.alert('Error', 'Please fill in all items');
      return;
    }
    
    try {
      // Make POST request to the backend with email and password
      const response = await fetch('http://10.0.2.2:3000/users/signup', {  // Replace with your actual backend URL
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),  // Send the entered email and password
      });
  
      const data = await response.json();

        console.log("Signup response:", data);  // Add log to check response content
        console.log("Response OK status:", response.ok); // Log whether the response was successful


      // Handle different server responses
         if (response.ok && data.status !== 'error') {
      Alert.alert('User Created', 'You have successfully created a new user!');
      return true;
    } else {
      // Handle API error responses
      const errorMessage = data.message || 'An error occurred';
      Alert.alert('Signup Failed', errorMessage);
      return false;
    }
    } catch (error) {
      // Handle network or server errors
      Alert.alert('Error', 'There was an error connecting to the server.');
      console.error(error);
    }
  };
