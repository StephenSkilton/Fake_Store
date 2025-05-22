import { cloneElement, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert,TouchableOpacity } from 'react-native';
import Ionicons from "react-native-vector-icons/Ionicons" 
import { useDispatch } from 'react-redux';

import { handleLogin } from '../API/UsersAPI';




export default function LoginScreen({navigation}) {
  
  // State for email and password
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch=useDispatch()
     
  const navigateToSignUp = () => {
    navigation.navigate("SignUp");  // Navigate to the "SignUp" screen
  };

 const login=()=>{
  if (!email || !password) {
        Alert.alert('Error', 'Please fill in both email and password');
        return;
      }
  
  handleLogin(email,password,navigation,dispatch)

}

const clearTextFields = () =>{
setEmail('')
setPassword('')
 }

  return (
    
    <View style={styles.container}>
      <Text style={styles.title}>Sign in with Email and Password</Text>

      {/* Email Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail} // Update state with email
      />

      {/* Password Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter your password"
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword} // Update state with password
      />

      {/* Login Button */}

      <View style={styles.addFixToText}>
                     
                       <TouchableOpacity style={styles.saveButton} onPress={clearTextFields}  >
                              <Ionicons name="close-outline" size={15} color={"white"}/>
                              <Text style={styles.buttonText}>Clear</Text>
                              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={login}>
                            <Ionicons name="happy" size={15} color={"white"}/>
                            <Text style={styles.buttonText}>Login</Text>
                            </TouchableOpacity>   
                             </View>
      

      {/* Sign Up Text */}
      <View style={styles.signupContainer}>
        <Text>Don't have an account?</Text>
        <Text style={styles.signupText} onPress={navigateToSignUp}>Sign Up</Text>
      </View>
    </View>
  );
};

// Styles for the form
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
 
    padding: 20,
    backgroundColor: '#f7f7f7',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
    paddingLeft: 10,
    fontSize: 16,
  },
  signupContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  signupText: {
    color: 'blue',
    marginTop: 5,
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
});

