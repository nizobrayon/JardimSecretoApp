import { useState } from "react";
import {View, Text, TextInput, StyleSheet, TouchableOpacity, FlatList, } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SearchScreen() {
  const [pesquisa, setPesquisa] = useState("");

  const plantas = [
    {
      id: 1,
      nome: "Rosa do Deserto",
      valor: "R$ 15,00",
    },
    {
      id: 2,
      nome: "Girassol",
      valor: "R$ 20,00",
    },
    {
      id: 3,
      nome: "Orquídea",
      valor: "R$ 35,00",
    },
  ];

  const plantasFiltradas = plantas.filter((planta) =>
    planta.nome.toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Pesquisar Plantas</Text>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Pesquise"
          placeholderTextColor="#777"
          value={pesquisa}
          onChangeText={setPesquisa}
        />

        <Ionicons
          name="search"
          size={20}
          color="#355C32"
        />
      </View>

      <Text style={styles.subtitle}>
        Encontre a planta que você procura
      </Text>

      <FlatList
        data={plantasFiltradas}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Nenhuma planta encontrada.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.plantaCard}>

            <View>
              <Text style={styles.plantaNome}>
                {item.nome}
              </Text>

              <Text style={styles.plantaValor}>
                {item.valor}
              </Text>
            </View>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>
                Ver
              </Text>
            </TouchableOpacity>

          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 55,
    backgroundColor: "#EEF5ED",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#294A27",
    marginBottom: 20,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#d9e2d5",
    borderRadius: 30,
    paddingHorizontal: 15,
    height: 50,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: "#333",
  },

  subtitle: {
    fontSize: 15,
    color: "#777",
    marginTop: 25,
    marginBottom: 15,
  },

  plantaCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D4DFD1",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    elevation: 2,
  },

  plantaNome: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#355C32",
    marginBottom: 5,
  },

  plantaValor: {
    fontSize: 14,
    color: "#777",
  },

  button: {
    backgroundColor: "#527D4D",
    paddingVertical: 9,
    paddingHorizontal: 18,
    borderRadius: 8,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  emptyText: {
    textAlign: "center",
    color: "#777",
    marginTop: 30,
    fontSize: 15,
  },
});