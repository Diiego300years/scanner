import { View, Text, Button, FlatList } from "react-native";
import { useRouter } from "expo-router";

const ITEMS = [
  { id: "1", name: "Item 1" },
  { id: "2", name: "Item 2" },
  { id: "3", name: "Item 3" },
];

export default function DetailsScreen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Button
            title={item.name}
            onPress={() => router.push(`/(details)/${item.id}`)}
          />
        )}
      />
    </View>
  );
}
