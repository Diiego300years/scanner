import { View, Text, StyleSheet, Pressable } from "react-native";
import { Link, router } from "expo-router";

export default function DetailsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Details Screen</Text>

      {/* Link dla prostej nawigacji */}
      <Link href="/details/123" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Go to Detail Item</Text>
        </Pressable>
      </Link>

      {/* router.push dla nawigacji z logiką */}
      <Pressable
        style={styles.button}
        onPress={() => {
          // Możesz dodać logikę tutaj
          router.back(); // lub router.push("/(tabs)/")
        }}
      >
        <Text style={styles.buttonText}>Back to Tab One</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  button: {
    marginTop: 15,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#007AFF",
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
