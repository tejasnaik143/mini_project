import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { addWord } from "../firebase/firestoreService";

export default function AddWordScreen() {
  const [word, setWord] = useState("");
  const [meaning, setMeaning] = useState("");

  const { user } = useContext(AuthContext);

  const save = async () => {
    if (!word || !meaning) {
      Alert.alert("Error", "Please enter both word and meaning.");
      return;
    }

    try {
      if (!user) return Alert.alert("Error", "User not logged in");

      await addWord(word, meaning, user.uid);
      Alert.alert("Success", "Word Added!");
      setWord("");
      setMeaning("");
    } catch (e) {
      console.log(e);
      Alert.alert("Error", "Failed to add word.");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>Add New Word</Text>

      <TextInput
        placeholder="Word"
        style={styles.input}
        value={word}
        onChangeText={setWord}
      />

      <TextInput
        placeholder="Meaning"
        style={styles.input}
        value={meaning}
        onChangeText={setMeaning}
      />

      <TouchableOpacity style={styles.saveButton} onPress={save}>
        <Text style={styles.saveButtonText}>Save Word</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#f2f2f2",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 30,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginVertical: 10,
    fontSize: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  saveButton: {
    backgroundColor: "#4e89ff",
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 20,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
