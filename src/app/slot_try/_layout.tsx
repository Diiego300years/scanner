import { Slot } from "expo-router";
import { View, StyleSheet } from "react-native";

export default function SlotTryLayout() {
  return (
    <View style={styles.container}>
      {/* Tutaj możesz dodać elementy wspólne dla całego slot_try */}
      {/* np. header, footer, sidebar */}

      {/* Slot automatycznie renderuje aktualną stronę */}
      <Slot />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // Twoje style
  },
});
