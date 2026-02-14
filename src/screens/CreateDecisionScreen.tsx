import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Slider from "@react-native-community/slider";
import { useDecisions } from "../hooks/useDecisions";

export default function CreateDecisionScreen({ navigation }: any) {
  const [title, setTitle] = useState("");
  const [confidence, setConfidence] = useState(50);
  const { createDecision } = useDecisions();

  const handleSave = () => {
    createDecision({
      title,
      choice: "do",
      confidence,
    });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.label}>Decision</Text>
      <TextInput
        style={styles.input}
        placeholder="Should I change jobs?"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Confidence: {confidence}%</Text>
      <Slider
        minimumValue={0}
        maximumValue={100}
        value={confidence}
        // onValueChange={setConfidence}
        onValueChange={(val) => setConfidence(Math.round(val))}
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={{ color: "white" }}>Save</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F8F9FA",
  },
  label: {
    fontWeight: "bold",
    marginTop: 20,
  },
  input: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  button: {
    marginTop: 30,
    backgroundColor: "#2F6BFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
});
