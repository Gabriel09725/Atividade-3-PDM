import { useState } from "react";
import { Text, TextInput, View } from "react-native";

export default function Atividade2() {
  const [senha, setSenha] = useState<string>("");
  const [confirmaSenha, setConfirmaSenha] = useState<string>("");

  return (
    <View>
      <Text>Senha</Text>
      <TextInput value={senha} onChangeText={setSenha} secureTextEntry />

      <Text>Confirma senha</Text>
      <TextInput
        value={confirmaSenha}
        onChangeText={setConfirmaSenha}
        secureTextEntry
      />

      {confirmaSenha !== "" &&
        (senha === confirmaSenha ? (
          <Text>As senhas coincidem</Text>
        ) : (
          <Text>As senhas são diferentes</Text>
        ))}
    </View>
  );
}
