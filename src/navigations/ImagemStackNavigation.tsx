// ImagemStackNavigation.tsx
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { CameraScreen } from "../screens/Camera";
import { ListaScreen } from "../screens/Lista";
import { IDados } from "../services/data";

// Tipagem dos parâmetros de navegação
export type RootStackParamList = {
  Camera: undefined;
  Lista: IDados; // quando for para Lista, enviamos um objeto do tipo IDados
};

// Criação do stack
const Stack = createNativeStackNavigator<RootStackParamList>();

export function ImagemStackNavigation() {
  return (
    <Stack.Navigator initialRouteName="Camera">
      <Stack.Screen
        name="Camera"
        component={CameraScreen}
        options={{ title: "Câmera" }}
      />
      <Stack.Screen
        name="Lista"
        component={ListaScreen}
        options={{ title: "Detalhes do Disco" }}
      />
    </Stack.Navigator>
  );
}

// Tipagem que você já usa nas telas
export type ImagemTypes = {
  navigation: any;
  route?: any;
};
