import React, { useContext } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { WordContext } from "../context/WordContext";

export default function FavoritesScreen() {
  const context = useContext(WordContext);
  if (!context) return null;

  const { favorites } = context;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favorites</Text>
      {favorites.length === 0 ? (
        <Text style={styles.empty}>No favorites yet.</Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.word}>{item.word}</Text>
              <Text style={styles.meaning}>{item.meaning}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  empty: { fontSize: 16, color: "#666" },
  card: {
    padding: 15,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    backgroundColor: "#f9f9f9",
  },
  word: { fontSize: 18, fontWeight: "bold" },
  meaning: { fontSize: 16, color: "#555", marginTop: 5 },
});