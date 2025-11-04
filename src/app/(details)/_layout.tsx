import { Stack } from "expo-router";
import { useColorScheme } from "@/src/components/useColorScheme";
import Colors from "@/src/constants/Colors";

export default function DetailsLayout() {
  const colorScheme = useColorScheme();

  return (
    <Stack
      screenOptions={{
        headerTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: true,
      }}
    >
      <Stack.Screen name="index" options={{ title: "Details List" }} />
      <Stack.Screen name="[id]" options={{ title: "Detail" }} />
    </Stack>
  );
}
