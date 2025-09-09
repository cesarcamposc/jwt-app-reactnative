import { Alert, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'

import AsyncStorage from '@react-native-async-storage/async-storage'
import api from '../utils/api'

const PerfilScreen = ({setToken}) => {
    const [perfil, setPerfil] = useState(null);
    
    useEffect(()=>{
        const fetchPerfil = async() => {
            try {
                const res = await api.get('/perfil');
                setPerfil(res.data.user);
            } catch (error) {
                Alert.alert("Error","No se pudo cargar");
            }            
        };
        fetchPerfil();
    },[]);

    const handleLogout = async() => {
        await AsyncStorage.removeItem('token');
        setToken(null);        
    };
        
  return (
    <View style={styles.container}>
        {
            perfil ? (
                <>
                <Text style={styles.text}>Bienvenido {perfil.name}</Text>
                <Text style={styles.text}>Email: {perfil.email}</Text>
                </>

        ) : ( <Text style={styles.text}>Cargando Perfil .... </Text>)
        }
        
        <Pressable onPress={handleLogout} style={styles.button}>
            <Text style={styles.textButton}>Cerrar Sesión</Text>
        </Pressable>
    </View>
    
  )
}

export default PerfilScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    
    text: {
        fontSize: 20,
        marginBottom: 50,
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