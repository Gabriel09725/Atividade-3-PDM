import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type ContadorProps = {
  titulo?: string;
  quantidade: number;
};

function Contador(props: ContadorProps) {
  return (
    <View style={styles.card_contador}>
      <Text style={styles.texto_contador}>Titulo: {props.titulo}</Text>
      <Text style={styles.texto_contador}>Quantidade: {props.quantidade}</Text>
    </View>
  );
}

export default function Exercicio1() {
  const [pessoas, setPessoas] = useState<number>(0);

  function cliqueEntrou() {
    console.log("Clique entrou");
    setPessoas((valorAnterior) => valorAnterior + 1);
    console.log(pessoas);
  }

  function cliqueSaiu() {
    console.log("Clique saiu");
    setPessoas((valorAnterior) => valorAnterior - 1);
    console.log(pessoas);
  }

  return (
    <View style={styles.container}>
      <Contador titulo={"Aluno"} quantidade={pessoas} />
      <Pressable onPress={cliqueEntrou}>
        <View style={styles.botao}>
          <Text style={styles.botao}>Entrou</Text>
        </View>
      </Pressable>

      <Pressable onPress={cliqueSaiu} disabled={pessoas === 0}>
        <View
          style={[
            styles.botao,
            styles.vermelho,
            pessoas === 0 && { backgroundColor: "gray" },
          ]}
        >
          <Text style={styles.texto_botao}>Saiu</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  botao: {
    backgroundColor: "blue",
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 5,
    marginVertical: 5,
  },
  vermelho: {
    backgroundColor: "red",
  },
  texto_botao: {
    color: "white",
  },
  card_contador: {
    backgroundColor: "green",
    padding: 10,
    borderRadius: 5,
  },
  texto_contador: {
    color: "red",
    fontSize: 16,
    fontWeight: "bold",
  },
});
