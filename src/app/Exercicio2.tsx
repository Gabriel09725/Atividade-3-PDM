import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type resumoPedidoProps = {
  nome: string;
  preco: number;
  quantidade: number;
};

function ResumoPedido(props: resumoPedidoProps) {
  return (
    <>
      <Text style={styles.texto_resumo}>nome: {props.nome}</Text>
      <Text style={styles.texto_resumo}>preco: {props.preco.toFixed(2)}</Text>
      <Text style={styles.texto_resumo}>quantidade: {props.quantidade}</Text>
      <Text style={styles.texto_resumo}>
        total: {(props.quantidade * props.preco).toFixed(2)}
      </Text>
    </>
  );
}
export default function Exercicio2() {
  const nome = "Jogo GTA VI";
  const preco = 550.9;

  const [quantidade, setQuantidade] = useState<number>(1);

  function cliqueAumentou() {
    console.log("Clique aumentou");
    setQuantidade((valorAnterior) => valorAnterior + 1);
    console.log(quantidade);
  }

  function cliqueDiminuiu() {
    console.log("Clique diminuiu");
    setQuantidade((valorAnterior) => valorAnterior - 1);
    console.log(quantidade);
  }

  return (
    <View style={styles.container}>
      <ResumoPedido nome={nome} preco={preco} quantidade={quantidade} />
      <Pressable onPress={cliqueAumentou}>
        <View style={styles.botao}>
          <Text style={styles.texto_botao}> + </Text>
        </View>
      </Pressable>

      <Pressable onPress={cliqueDiminuiu}>
        <View style={styles.botao}>
          <Text style={styles.texto_botao}> - </Text>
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
  texto_resumo: {
    fontSize: 20,
    fontWeight: "700",
  },
});
