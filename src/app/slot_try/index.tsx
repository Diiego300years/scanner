import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function SlotTryHome() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Slot Try - Home</Text>
      <Button
        title="Go to Page 1"
        onPress={() => router.push("/slot_try/page1")}
      />
    </View>
  );
}
