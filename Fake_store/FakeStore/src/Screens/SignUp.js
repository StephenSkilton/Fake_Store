import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert,TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { handleSignUp,handleLogin  } from '../API/UsersAPI';
import Ionicons from "react-native-vector-icons/Ionicons" 

export default function SignUp({ navigation }){
  // State for email and password
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();  // Access Redux dispatch function

  const clearInputs =()=>{
    setName('')
    setEmail('')
    setPassword('')
  }

  const signUpUser = async () => {
  const success = await handleSignUp(name, email, password);
  if (success) {
    handleLogin(email, password, navigation, dispatch);
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign up a new user</Text>

      {/* Name Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      {/* Email Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      {/* Password Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter your password"
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
      />
 <View style={styles.addFixToText}>
                     <TouchableOpacity style={styles.saveButton} onPress={clearInputs}>
                            <Ionicons name="close-outline" size={15} color={"white"}/>
                            <Text style={styles.buttonText}>Clear</Text>
                            </TouchableOpacity>
                       <TouchableOpacity style={styles.saveButton} onPress={signUpUser}  >
                              <Ionicons name="happy" size={15} color={"white"}/>
                              <Text style={styles.buttonText}>sign up</Text>
                              </TouchableOpacity>
                  </View>
      {/* Signup Button */}
 

      {/* Sign Up Text */}
      <View style={styles.signupContainer}>
        <Text>Already have an account?</Text>
        <Text style={styles.signupText} onPress={() => navigation.navigate('Login')}>
          Login
        </Text>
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

