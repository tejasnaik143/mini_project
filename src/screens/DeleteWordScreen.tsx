import React, { useState, useEffect, useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { getWords, deleteWord } from "../firebase/firestoreService";

export default function DeleteWordScreen() {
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

  const remove = async (id: string) => {
    if (!user) return;
    await deleteWord(user.uid, id);
    Alert.alert("Deleted", "Word removed.");
    loadWords();
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.word}>{item.word}</Text>
        <Text style={styles.meaning}>{item.meaning}</Text>
      </View>
      <TouchableOpacity style={styles.deleteButton} onPress={() => remove(item.id)}>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Delete Words</Text>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
  deleteButton: {
    backgroundColor: "#ff4d4d",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 25,
  },
  deleteText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
});
