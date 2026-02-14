import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../constants/theme";
import { useDecisions } from "../hooks/useDecisions";
import { calculateAccuracy, calculateOverconfidence } from "../utils/analytics";
import DecisionCard from "../components/DecisionCard";

export default function DashboardScreen({ navigation }: any) {
  const { data = [] } = useDecisions();

  const accuracy = calculateAccuracy(data);
  const overconfidence = calculateOverconfidence(data);
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.statBox}>
          <Text style={styles.headerSmall}>Success Rate</Text>
          <Text style={styles.statBig}>{accuracy}%</Text>
          <Text style={styles.overconfidence}>
            Over-Confidence: <Text style={{ color: "#16A34A" }}>+{overconfidence}%</Text>
          </Text>
        </View>

        {/* Graph */}
        <Text style={styles.sectionTitle}>当たる曜日</Text>
        <View style={styles.chartContainer}>
          {["月", "火", "水", "木", "金", "土", "日"].map((day, i) => (
            <View key={i} style={styles.barWrapper}>
              <View
                style={[
                  styles.bar,
                  { height: 40 + Math.random() * 60 },
                ]}
              />
              <Text style={styles.dayText}>{day}</Text>
            </View>
          ))}
        </View>

        {/* Card Lists */}
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 100 }}
          renderItem={({ item }) => <DecisionCard decision={item} />}
        />

        {/* Bottom button */}
        <LinearGradient
          colors={[COLORS.primary, "#1D4ED8"]}
          style={styles.bottomButton}
        >
          <TouchableOpacity
            onPress={() => navigation.navigate("Create")}
          >
            <Text style={styles.bottomButtonText}>
              ＋ Record Decision
            </Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1, padding: 20 },
  headerSmall: {
    textAlign: "center",
    fontSize: 16,
    color: COLORS.textSub,
  },
  statBox: {
    alignItems: "center",
    marginVertical: 20,
  },
  statBig: {
    fontSize: 48,
    fontWeight: "bold",
  },
  overconfidence: {
    marginTop: 8,
    color: COLORS.textSub,
  },
  sectionTitle: {
    fontWeight: "bold",
    marginBottom: 10,
  },
  chartContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  barWrapper: { alignItems: "center" },
  bar: {
    width: 16,
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  dayText: { marginTop: 4, fontSize: 12 },
  bottomButton: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  bottomButtonText: {
    color: "white",
    fontWeight: "bold",
  },
});
