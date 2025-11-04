import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Page2() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Page 2</Text>
      <Button title="Back Home" onPress={() => router.push("/(tabs)")} />
    </View>
  );
}
