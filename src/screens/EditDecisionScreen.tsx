import React, { memo, useState } from "react";
import {
  Text,
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Slider from "@react-native-community/slider";
import { useDecisions } from "../hooks/useDecisions";

export default function EditDecisionScreen({ route, navigation }: any) {
  const { decision } = route.params;

  const [title, setTitle] = useState(decision.title);
  const [confidence, setConfidence] = useState(decision.confidence);
  const [result, setResult] = useState(decision.result);

  const { updateDecision } = useDecisions();

  const handleUpdate = async () => {
    await updateDecision({ 
      id: decision.id,
      title,
      confidence,
      result,
    });
    
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.label}>Edit Decision</Text>

      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Confidence: {confidence}%</Text>
      <Slider
        minimumValue={0}
        maximumValue={100}
        value={confidence}
        onValueChange={setConfidence}
      />

            <Text style={styles.label}>Result</Text>

      <View style={styles.resultContainer}>
        <TouchableOpacity
          style={[
            styles.resultButton,
            result === "success" && styles.successActive,
          ]}
          onPress={() => setResult("success")}
        >
          <Text style={styles.resultText}>✅ Success</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.resultButton,
            result === "failure" && styles.failureActive,
          ]}
          onPress={() => setResult("failure")}
        >
          <Text style={styles.resultText}>❌ Failure</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleUpdate}>
        <Text style={{ color: "white" }}>Update</Text>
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
  resultContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  resultButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 5,
    backgroundColor: "#DDD",
    alignItems: "center",
  },
  successActive: {
    backgroundColor: "#4CAF50",
  },
  failureActive: {
    backgroundColor: "#F44336",
  },
  resultText: {
    color: "white",
    fontWeight: "bold",
  },
  button: {
    marginTop: 30,
    backgroundColor: "#2F6BFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
});
