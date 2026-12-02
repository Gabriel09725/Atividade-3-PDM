import { useState } from "react";
import { Button, Text, View } from "react-native";

export default function Atividade1() {
  const [vagas, setVagas] = useState<number>(5);

  return (
    <View>
      <Text>Vagas: {vagas} </Text>
      <Button
        title="Reservar Vaga"
        onPress={() => {
          setVagas((anterior) => anterior - 1);
        }}
        disabled={vagas === 0}
      />

      {vagas === 0 && <Text>Turma Lotada</Text>}
    </View>
  );
}
