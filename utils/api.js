import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

const api = axios.create({
    baseURL: 'http://192.168.1.X:3000' // Reemplaza X con tu número IP local
});

api.interceptors.request.use(async(config) => {
    try {
        const token = await AsyncStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;        
        }
        return config;
    } catch (error) {
        console.error('Error al obtener el token:', error);
        return Promise.reject(error);
    }    
});

export default api;