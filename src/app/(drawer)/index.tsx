import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { useNavigation } from "@react-navigation/native";

type DrawerNavigation = DrawerNavigationProp<any>;

export default function DrawerHomeScreen() {
  const router = useRouter();
  const navigation = useNavigation<DrawerNavigation>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Drawer Home</Text>

      <Button title="Otwórz menu" onPress={() => navigation.toggleDrawer()} />

      <Button
        title="Przejdź do User 1"
        onPress={() => router.push("(drawer)/user/1")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});
