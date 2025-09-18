import { StyleSheet, Text, View } from "react-native";
import { ComponentButtonInterface } from "../components";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigations/ImagemStackNavigation";

// Tipagem para a tela
type Props = NativeStackScreenProps<RootStackParamList, "Lista">;

export function ListaScreen({ navigation, route }: Props) {
  const disco = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detalhes do Disco</Text>
      <Text>Banda: {disco.banda}</Text>
      <Text>Álbum: {disco.album}</Text>
      <Text>Ano: {disco.ano}</Text>
      <Text>Músicas: {disco.musicas}</Text>
      <Text>Proprietário: {disco.user.name}</Text>
      <Text>Disponível: {disco.user.disponivel ? "Sim" : "Não"}</Text>

      <ComponentButtonInterface
        type="primary"
        title="Voltar"
        onPress={() => navigation.navigate("Camera")}
      />
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
});
