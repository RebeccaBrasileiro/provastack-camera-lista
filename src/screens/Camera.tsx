import {
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ComponentButtonInterface } from "../components";
import { IDados, dados } from "../services/data";
import { colors } from "../styles/colors";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigations/ImagemStackNavigation";

// Tipagem para a tela
type Props = NativeStackScreenProps<RootStackParamList, "Camera">;

export function CameraScreen({ navigation }: Props) {
  const renderItem = ({ item }: { item: IDados }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemTitle}>
        {item.banda} - {item.user.name}
      </Text>
      <ComponentButtonInterface
        title="detalhes"
        type="primary"
        onPress={() => navigation.navigate("Lista", item)}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={dados}
        renderItem={renderItem}
        keyExtractor={(i) => i.id}
        ListHeaderComponent={<Text style={styles.title}>Ver discos</Text>}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum disco registrado.</Text>}
      />
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  itemContainer: {
    backgroundColor: colors.secondary,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.black,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.black,
    marginBottom: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.black,
    marginBottom: 20,
    textAlign: "center",
  },
  emptyText: {
    fontSize: 16,
    color: colors.black,
    textAlign: "center",
    marginTop: 50,
  },
});
