import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Decision } from "../types/decision";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../constants/theme";


export default function DecisionCard({ decision }: { decision: Decision }) {
  const navigation = useNavigation<any>();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("Edit", { decision })}
    >
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{decision.title}</Text>
        <Text style={styles.cardSub}>Confidence: {decision.confidence}%</Text>
        <View 
          style={[
              decision.result === "success"
              ? styles.badgeSuccess
              : decision.result === "failure"
              ? styles.badgeFailure
              : { display: "none" },
          ]}
        >
          <Text style={styles.badgeText}>
            {decision.result
              ? decision.result.toUpperCase()
              : "Not evaluated"}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardTitle: { fontWeight: "bold" },
  cardSub: { color: COLORS.textSub, marginTop: 4 },
  badgeSuccess: {
    position: "absolute",
    right: 16,
    top: 16,
    backgroundColor: COLORS.success,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeFailure: {
    position: "absolute",
    right: 16,
    top: 16,
    backgroundColor: COLORS.failure,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: { color: "white", fontSize: 12 },
});

   