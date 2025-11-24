import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function HomeScreen({ navigation }: any) {
  const { user, logout } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dictionary App</Text>
      <Text style={styles.subtitle}>Logged in as: {user?.email}</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("AddWord")}>
        <Text style={styles.buttonText}>Add Word</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("DeleteWord")}>
        <Text style={styles.buttonText}>Delete Word</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("SearchWord")}>
        <Text style={styles.buttonText}>Search Word</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Dictionary")}>
        <Text style={styles.buttonText}>Dictionary</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#f2f2f2" },
  title: { fontSize: 32, fontWeight: "bold", marginBottom: 10, color: "#333" },
  subtitle: { fontSize: 16, marginBottom: 30, color: "#555" },
  button: {
    width: "80%",
    backgroundColor: "#4e89ff",
    paddingVertical: 15,
    borderRadius: 25,
    marginVertical: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  logoutButton: {
    width: "80%",
    backgroundColor: "#ff4d4d",
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 20,
    alignItems: "center",
  },
  logoutText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
