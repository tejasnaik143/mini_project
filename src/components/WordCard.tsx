// src/components/WordCard.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = {
  word: string;
  meaning: string;
};

export default function WordCard({ word, meaning }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.word}>{word}</Text>
      <Text style={styles.meaning}>{meaning}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, borderBottomWidth: 1, borderBottomColor: "#eee" },
  word: { fontWeight: "700", fontSize: 16 },
  meaning: { marginTop: 6 },
});
