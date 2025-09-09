import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../utils/api';

const LoginScreen = ({setToken}) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async() => {
        try{
            const res = await api.post("/login", {email, password});
            const token = res.data.token;
            AsyncStorage.setItem("token", token);
            setToken(token);
        } catch(error){
            Alert.alert("Error", "Credenciales Inválidas");
        }        
    };
    
  return (
    <View style={styles.container}>   
      <Text style={styles.title}>Login Screen JWT</Text>
      <TextInput 
      style={styles.input}
      placeholder='Enter Email'
      value={email}
      onChangeText={setEmail}
      />

      <TextInput 
      style={styles.input}
      placeholder='Enter Password'
      secureTextEntry
      value={password}
      onChangeText={setPassword}
      />

      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.textButton}>Ingresar</Text>
      </Pressable>
    </View>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },

    title: {
        fontSize: 25,
        marginBottom: 20,
        textAlign: 'center',
    },

    input: {
        width: '90%',
        borderWidth: 2,
        borderColor: 'purple',
        borderRadius: 10,
        marginBottom: 20,
        padding: 10, 
    },
    
    button: {
        borderWidth: 2,
        padding: 20,
        borderRadius: 10,
        backgroundColor: 'orange'
    },
    
    textButton: {
        fontSize: 25,
        color: 'white',
        fontWeight: 'bold',
    }
})