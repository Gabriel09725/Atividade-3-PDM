import { FlatList, StyleSheet, Text, View } from "react-native";

const listaProdutos = [
  { nome: "Produto 1", preco: 10 },
  { nome: "Produto 2", preco: 20 },
];

export default function ExemploFlatList2() {
  return (
    <FlatList
      data={listaProdutos}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.texto}>{item.nome}</Text>
          <Text style={styles.texto}>R$ {item.preco.toFixed(2)}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 5,
    padding: 16,
  },
  texto: {
    fontSize: 16,
    color: "#1e293b",
  },
});
