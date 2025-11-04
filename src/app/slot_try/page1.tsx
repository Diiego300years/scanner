import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Page1() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Page 1</Text>
      <Button
        title="Go to Page 2"
        onPress={() => router.push("/slot_try/page2")}
      />
    </View>
  );
}
