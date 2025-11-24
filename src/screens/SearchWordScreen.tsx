import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { getWords } from "../firebase/firestoreService";

export default function SearchWordScreen() {
  const { user } = useContext(AuthContext);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[] | null>(null);

  const search = async () => {
    if (!user) return;

    const list = await getWords(user.uid);

    const found = list.filter(
      (w) =>
        w.word.toLowerCase().includes(query.toLowerCase()) ||
        w.meaning.toLowerCase().includes(query.toLowerCase())
    );

    setResults(found.length > 0 ? found : null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Search Word</Text>

      <TextInput
        placeholder="Enter word or meaning..."
        value={query}
        onChangeText={setQuery}
        style={styles.input}
      />

      <TouchableOpacity style={styles.searchButton} onPress={search}>
        <Text style={styles.searchButtonText}>Search</Text>
      </TouchableOpacity>

      {results ? (
        <ScrollView style={{ marginTop: 20 }}>
          {results.map((item) => (
            <View key={item.id} style={styles.result}>
              <Text style={styles.word}>{item.word}</Text>
              <Text style={styles.meaning}>{item.meaning}</Text>
            </View>
          ))}
        </ScrollView>
      ) : query ? (
        <Text style={styles.noResult}>No results found.</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f2f2f2" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, color: "#333", textAlign: "center" },
  input: {
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 16,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  searchButton: {
    backgroundColor: "#4e89ff",
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: "center",
  },
  searchButtonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  result: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  word: { fontSize: 20, fontWeight: "bold", color: "#333" },
  meaning: { fontSize: 16, color: "#555", marginTop: 5 },
  noResult: { marginTop: 20, color: "#555", textAlign: "center" },
});
