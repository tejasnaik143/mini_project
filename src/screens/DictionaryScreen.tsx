import React, { useEffect, useState, useContext } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { getWords } from "../firebase/firestoreService";

export default function DictionaryScreen() {
  const { user } = useContext(AuthContext);
  const [words, setWords] = useState<any[]>([]);

  const loadWords = async () => {
    if (!user) return;
    const list = await getWords(user.uid);
    setWords(list);
  };

  useEffect(() => {
    loadWords();
  }, []);

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Text style={styles.word}>{item.word}</Text>
      <Text style={styles.meaning}>{item.meaning}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Dictionary</Text>
      <FlatList
        data={words}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f2f2f2" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, color: "#333", textAlign: "center" },
  card: {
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
  word: { fontSize: 18, fontWeight: "bold", color: "#333" },
  meaning: { fontSize: 16, color: "#555", marginTop: 5 },
});
