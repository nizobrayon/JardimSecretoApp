
import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import api from "../services/api"; // Ajuste o caminho se necessário

export default function SearchScreen() {
  const [pesquisa, setPesquisa] = useState("");
  const [plantas, setPlantas] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Busca todas as plantas cadastradas
  async function buscarTodasPlantas() {
    try {
      const response = await api.get("/plants");
      setPlantas(response.data);
    } catch (error) {
      console.error("Erro ao buscar plantas:", error);
      setPlantas([]);
    } finally {
      setCarregando(false);
    }
  }

  // Pesquisa plantas pelo nome
  async function pesquisarPlantas(valor) {
    setCarregando(true);

    try {
      const response = await api.get("/plants/search", {
        params: { nome: valor },
      });

      setPlantas(response.data);
    } catch (error) {
      console.error("Erro ao pesquisar plantas:", error);
      setPlantas([]);
    } finally {
      setCarregando(false);
    }
  }

  // Atualiza a lista conforme o usuário digita
  useEffect(() => {
    if (pesquisa.trim() === "") {
      buscarTodasPlantas();
    } else {
      pesquisarPlantas(pesquisa.trim());
    }
  }, [pesquisa]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pesquisar Plantas</Text>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Pesquise uma planta"
          placeholderTextColor="#777"
          value={pesquisa}
          onChangeText={setPesquisa}
        />

        <Ionicons name="search" size={20} color="#355C32" />
      </View>

      <Text style={styles.subtitle}>
        Encontre a planta que você procura
      </Text>

      {carregando ? (
        <ActivityIndicator size="large" color="#355C32" />
      ) : (
        <FlatList
          data={plantas}
          keyExtractor={(item, index) =>
            String(item.id ?? item.id_plant ?? index)
          }
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              Nenhuma planta encontrada.
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.plantaCard}>
              <View style={styles.plantaInfo}>
                <Text style={styles.plantaNome}>
                  {item.nome}
                </Text>

                <Text style={styles.plantaValor}>
                  {item.valor != null
                    ? `R$ ${item.valor}`
                    : "Valor não informado"}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.button}
                onPress={() =>
                  console.log("Planta selecionada:", item)
                }
              >
                <Text style={styles.buttonText}>Ver</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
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
    backgroundColor: "#D9E2D5",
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

  plantaInfo: {
    flex: 1,
    marginRight: 10,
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
