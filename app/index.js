import { Text, View } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"; // Corregido el nombre
import LoginScreen from '../screens/LoginScreen';
import PerfilScreen from '../screens/PerfilScreen';
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

export default function Index() {
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // Añadido estado de carga

  useEffect(() => {
    const checkToken = async () => {
      try {
        const savedToken = await AsyncStorage.getItem("token");
        setToken(savedToken);
      } catch (error) {
        console.error("Error al verificar el token:", error);
      } finally {
        setIsLoading(false);
      }
    };
    checkToken();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Cargando...</Text>
      </View>
    );
  }
  
  return (
    <Stack.Navigator screenOptions={{
      headerShown: true,
      headerStyle: {
        backgroundColor: '#f4511e',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    }}>
      {token ? (
        <Stack.Screen 
          name="Perfil" 
          component={PerfilScreen}
          initialParams={{ setToken }}
        />
      ) : (
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          initialParams={{ setToken }}
        />
      )}
    </Stack.Navigator>
  );
}
