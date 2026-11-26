import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function App() {
  const [vagas, setVagas] = useState<number>(5);
  const [senha, setsenha] = useState<string>("");
  const [confirma, setConfirma] = useState<string>("");
  const [nome, setNome] = useState<string>("");

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20, gap: 10 }}>
      <Text>Vagas Disponíveis: {vagas}</Text>
      <Button
        title="Reservar Vaga"
        onPress={() => setVagas(vagas - 1)}
        disabled={vagas === 0}
      />
      {vagas === 0 && <Text>Turma lotada</Text>}

      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setsenha}
        style={{ borderWidth: 1, padding: 8 }}
      />

      <TextInput
        placeholder="Confirme a Senha"
        secureTextEntry
        value={confirma}
        onChangeText={setConfirma}
        style={{ borderWidth: 1, padding: 8 }}
      />
      {confirma !== "" && (
        <Text>
          {senha === confirma ? "Senha Confirmada" : "Senhas Diferentes"}
        </Text>
      )}
    </View>
  );
}
