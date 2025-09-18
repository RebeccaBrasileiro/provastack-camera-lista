import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { ImagemStackNavigation } from "./src/navigations/ImagemStackNavigation";

export default function App() {
  return (
    <NavigationContainer>
      <ImagemStackNavigation />
    </NavigationContainer>
  );
}
