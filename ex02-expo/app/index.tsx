import * as React from "react";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Image, ScrollView, StyleSheet, View } from "react-native";
import {
  Button,
  Text,
  TextInput,
  Card,
  Divider,
  Provider as PaperProvider,
} from "react-native-paper";

export default function Index() {
  const router = useRouter();
  const [idade, setIdade] = useState("");
  const [showDetails, setShowDetails] = useState(true);
  const anoNasc = new Date().getFullYear() - parseInt(idade);

  return (
    <PaperProvider>
      <ScrollView contentContainerStyle={styles.container}>
        <Text variant="headlineMedium" style={styles.title}>
          Olá Turma!
        </Text>

        <Card style={styles.card}>
          <Card.Cover source={require("@/assets/images/avatar.jpg")} />
          <Card.Content>
            <Text variant="bodyMedium" style={{ marginTop: 10 }}>
              Este é um App de exemplo da disciplina Programação Web e Mobile do
              Curso de Ciência da Computação da Universidade Católica de
              Pernambuco (semestre 2025.2)
            </Text>
          </Card.Content>
        </Card>

        <Divider style={{ marginVertical: 15, width: "80%" }} />

        <TextInput
          label="Qual a sua idade?"
          value={idade}
          onChangeText={setIdade}
          mode="outlined"
          keyboardType="numeric"
          style={styles.input}
        />

        {!isNaN(anoNasc) && idade !== "" && (
          <Text variant="titleMedium">Você nasceu em {anoNasc}</Text>
        )}

        <View style={styles.buttonsContainer}>
          <Button
            mode="contained"
            onPress={() => Alert.alert("Botão OK pressionado")}
            style={styles.button}
          >
            OK
          </Button>

          <Button
            mode="outlined"
            onPress={() => Alert.alert("Botão Cancel pressionado")}
            style={styles.button}
          >
            Cancelar
          </Button>
        </View>

        <Button
          mode="elevated"
          onPress={() => router.navigate("/taskList")}
          style={{ marginTop: 20 }}
        >
          Ir para Lista de Tarefas
        </Button>

        <View style={styles.space} />
      </ScrollView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: "#f5f5dc",
    padding: 20,
  },
  title: {
    marginBottom: 20,
    fontWeight: "bold",
  },
  card: {
    width: 300,
    borderRadius: 10,
  },
  input: {
    width: 250,
    marginVertical: 15,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: 250,
  },
  button: {
    marginHorizontal: 5,
  },
  space: {
    height: 70,
  },
});
