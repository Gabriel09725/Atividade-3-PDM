import { useState } from "react";
import {
  Alert,
  Button,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Exercicio3() {
  const [nome, setNome] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [senha, setSenha] = useState<string>("");
  const [confirmaSenha, setConfirmaSenha] = useState<string>("");

  const [senhaVisivel, setSenhaVisivel] = useState<boolean>(false);
  const [confirmaSenhaVisivel, setConfirmaSenhaVisivel] =
    useState<boolean>(false);

  // 1. Um estado de erro individual para cada campo
  const [erros, setErros] = useState({
    nome: false,
    email: false,
    senha: false,
    confirmaSenha: false,
  });

  function validarCampos() {
    // 2. Verifica todos os campos de uma vez
    const novosErros = {
      nome: nome.trim() === "",
      email: email.trim() === "",
      senha: senha.trim().length < 6,
      confirmaSenha: confirmaSenha.trim().length < 6 || senha !== confirmaSenha,
    };

    setErros(novosErros);

    // Retorna true apenas se nenhum campo tiver erro
    return !Object.values(novosErros).some((erro) => erro === true);
  }

  function cadastrar() {
    // 3. Correção: adicionados os parênteses () para executar a função
    if (!validarCampos()) {
      return;
    }

    Alert.alert("Campos válidos, irá cadastrar...");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo_campo}>Nome</Text>
      <TextInput
        value={nome}
        onChangeText={(texto) => {
          setNome(texto);
          setErros((prev) => ({ ...prev, nome: false })); // Limpa o erro ao digitar
        }}
        // 4. Aplica o estilo vermelho condicionalmente usando array
        style={[styles.campo_texto, erros.nome && styles.campo_erro]}
      />

      <Text style={styles.titulo_campo}>E-mail</Text>
      <TextInput
        value={email}
        onChangeText={(texto) => {
          setEmail(texto);
          setErros((prev) => ({ ...prev, email: false }));
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        style={[styles.campo_texto, erros.email && styles.campo_erro]}
      />

      <Text style={styles.titulo_campo}>Senha</Text>
      <View style={styles.painel_senha}>
        <TextInput
          value={senha}
          onChangeText={(texto) => {
            setSenha(texto);
            setErros((prev) => ({ ...prev, senha: false }));
          }}
          secureTextEntry={!senhaVisivel}
          style={[
            styles.campo_texto,
            styles.campo_senha,
            erros.senha && styles.campo_erro,
          ]}
        />
        <Pressable
          style={styles.botao_visualizar_senha}
          onPress={() => setSenhaVisivel((anterior) => !anterior)}
        >
          <Text style={styles.titulo_campo}>{senhaVisivel ? "🙈" : "👁️"}</Text>
        </Pressable>
      </View>

      <Text style={styles.titulo_campo}>Confirma senha</Text>
      <View style={styles.painel_senha}>
        <TextInput
          value={confirmaSenha}
          onChangeText={(texto) => {
            setConfirmaSenha(texto);
            setErros((prev) => ({ ...prev, confirmaSenha: false }));
          }}
          secureTextEntry={!confirmaSenhaVisivel}
          style={[
            styles.campo_texto,
            styles.campo_senha,
            erros.confirmaSenha && styles.campo_erro,
          ]}
        />
        <Pressable
          style={styles.botao_visualizar_senha}
          onPress={() => setConfirmaSenhaVisivel((anterior) => !anterior)}
        >
          <Text style={styles.titulo_campo}>
            {confirmaSenhaVisivel ? "🙈" : "👁️"}
          </Text>
        </Pressable>
      </View>

      <Button title="Cadastrar" onPress={cadastrar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  titulo_campo: {
    fontSize: 20,
  },
  campo_texto: {
    borderWidth: 2,
    borderColor: "#000", // Cor padrão da borda
    borderRadius: 5,
    margin: 5,
    padding: 8,
  },
  // 5. Novo estilo para quando houver erro
  campo_erro: {
    borderColor: "#ff0000",
    backgroundColor: "#ffe6e6", // Fundo levemente avermelhado (opcional)
  },
  painel_senha: {
    flexDirection: "row",
  },
  campo_senha: {
    flex: 1,
  },
  botao_visualizar_senha: {
    justifyContent: "center",
  },
});
