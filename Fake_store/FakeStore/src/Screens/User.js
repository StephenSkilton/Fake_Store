import { View, Text, Button,StyleSheet,Modal,TextInput,TouchableOpacity } from 'react-native';
import { useDispatch,useSelector} from 'react-redux';
import { logout } from '../LoggedIn/authSlice'; // Import logout action
import { clearCart } from '../Cart/cartSlice';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { handleUpdateUser } from '../API/UsersAPI';
import Ionicons from "react-native-vector-icons/Ionicons"
import { Alert } from 'react-native';





export default function User(){       
    const [modalVisible,setModalVisible] = useState(false);
    const dispatch = useDispatch();
    const handleLogout = () => {
    dispatch(clearCart());
    dispatch(logout());  // Dispatch the logout action
  
  
  };
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
   const authToken = useSelector((state) => state.auth.authToken);
   const user = useSelector((state) => state.auth.user);

   const updateUser=()=>{
    if (!name || !password) {
            Alert.alert('Error', 'Please fill in both Name and password');
            return;
          }
handleUpdateUser(name,password,authToken,dispatch)
setModalVisible(false)
setName('')
setPassword('')
   }
  
    return(



  
   <View style={{flex:1}}>
    <View style={styles.box}>
      <Text style={styles.text2}>User Profile</Text>
    </View>
    <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}

>
<View style={styles.modalOverlay}>
<View style={styles.modalContent}>
<Text>Name</Text>
 <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName} // Update state with email
      />

      {/* Password Input */}
     
<Text>Password</Text>
 <TextInput
        style={styles.input}
        placeholder="Enter your password"
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword} // Update state with password
      />

       <View style={styles.addFixToText}>
               <TouchableOpacity style={styles.saveButton} onPress={()=>updateUser(name,password,authToken,dispatch)}>
                      <Ionicons name="checkmark" size={15} color={"white"}/>
                      <Text style={styles.buttonText}>Confirm</Text>
                      </TouchableOpacity>
                 <TouchableOpacity style={styles.saveButton} onPress={() => setModalVisible(false)}  >
                        <Ionicons name="close-outline" size={15} color={"white"}/>
                        <Text style={styles.buttonText}>Cancel</Text>
                        </TouchableOpacity>
            </View>

</View>
</View>
</Modal>


<View style={styles.container}>
<Text>Name: {user?.name||"N/A"} </Text>
<Text>Email: {user?.email||"N/A"}</Text>

</View>
  <View style={styles.addFixToText}>
               <TouchableOpacity style={styles.saveButton} onPress={() => setModalVisible(true)}>
                      <Ionicons name="color-wand" size={15} color={"white"}/>
                      <Text style={styles.buttonText}>update</Text>
                      </TouchableOpacity>
                 <TouchableOpacity style={styles.saveButton} onPress={handleLogout}  >
                        <Ionicons name="log-out" size={15} color={"white"}/>
                        <Text style={styles.buttonText}>log out</Text>
                        </TouchableOpacity>
            </View>


   </View>
      

        )
  
 
  
    
  }


  const styles = StyleSheet.create({
    container: {
     
    flex: 1,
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
    modalOverlay: {
flex: 1,
backgroundColor: "rgba(0,0,0,0.5)", // dimmed background
justifyContent: "center",
alignItems: "center",
},
modalContent: {
width: 300,
backgroundColor: "white",
padding: 20,
borderRadius: 10,
elevation: 5,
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
  });