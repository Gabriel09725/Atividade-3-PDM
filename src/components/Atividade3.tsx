import { useState } from "react";
import {
    FlatList,
    Keyboard,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

type ShoppingItem = {
  id: string;
  name: string;
};

export default function ShoppingListScreen() {
  const [text, setText] = useState<string>("");
  const [items, setItems] = useState<ShoppingItem[]>([]);

  const addItem = () => {
    const name = text.trim();
    if (name === "") return;

    const newItem: ShoppingItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name,
    };

    setItems((prev) => [...prev, newItem]);
    setText("");
    Keyboard.dismiss();
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const renderItem = ({ item }: { item: ShoppingItem }) => (
    <View style={styles.row}>
      <Text style={styles.itemText}>{item.name}</Text>
      <Pressable
        onPress={() => removeItem(item.id)}
        accessibilityRole="button"
        accessibilityLabel={`Remover ${item.name}`}
        style={({ pressed }) => [
          styles.removeButton,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.removeText}>Remover</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Lista de compras</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Ex.: arroz, leite, café"
          placeholderTextColor="#8a8f98"
          returnKeyType="done"
          onSubmitEditing={addItem}
        />
        <Pressable
          onPress={addItem}
          accessibilityRole="button"
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
        >
          <Text style={styles.addText}>Adicionar</Text>
        </Pressable>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={
          items.length === 0 ? styles.emptyContainer : undefined
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Nenhum item na lista. Digite acima e toque em Adicionar.
          </Text>
        }
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7f4",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1f2a24",
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    height: 48,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#cfd4cc",
    backgroundColor: "#ffffff",
    fontSize: 16,
    color: "#1f2a24",
  },
  addButton: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: "#2f7d4f",
    alignItems: "center",
    justifyContent: "center",
  },
  addText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#cfd4cc",
  },
  itemText: {
    flex: 1,
    fontSize: 17,
    color: "#1f2a24",
    paddingRight: 12,
  },
  removeButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#c0392b",
  },
  removeText: {
    color: "#c0392b",
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.6,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#6b736d",
    textAlign: "center",
    paddingHorizontal: 24,
  },
});
