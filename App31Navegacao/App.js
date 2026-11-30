// Documentação para navegação no react native
// reactnavigation.org
// Siga a documentação para instalar os requisitos:
// npx expo install @react-navigation/native
// npx expo install react-native-screens react-native-safe-area-context
// npx expo install @react-navigation/native-stack

// crie uma pasta src
// dentro crie uma pasta pages
// dentro de pages, crie uma pasta Home
// dentro crie um arquivo index.js

// dentro de pages, crie uma pasta Sobre
// dentro crie um arquivo index.js
import {  } from 'react';
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./src/pages/Home";
import Sobre from "./src/pages/Sobre";

const Stack = createNativeStackNavigator();

export default function App(){
  return(
    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen 
          name="Home" 
          component={Home}
          options={{
            title: "Página Inicial",
            headerStyle:{backgroundColor: "#121212"},
            headerTintColor: "#FFF"
          }}
        />

        <Stack.Screen 
          name="Sobre" 
          component={Sobre} 
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}