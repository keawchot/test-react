import { StatusBar } from "expo-status-bar";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const steps = [
  "Install Node.js 20 LTS or newer.",
  "Run npm install in the project root.",
  "Start the dev server with npm run start.",
  "Open the app in Expo Go or an emulator.",
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>React Native</Text>
        <Text style={styles.title}>Project is ready for Expo-based development.</Text>
        <Text style={styles.description}>
          This starter uses React Native with Expo and TypeScript so you can run
          the same code on iOS, Android, and web.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick start</Text>
          {steps.map((step, index) => (
            <View key={step} style={styles.stepRow}>
              <Text style={styles.stepIndex}>{index + 1}</Text>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f4efe5",
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 48,
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: "#7b5c38",
    marginBottom: 12,
  },
  title: {
    fontSize: 36,
    lineHeight: 42,
    fontWeight: "800",
    color: "#1f1a14",
    marginBottom: 16,
  },
  description: {
    fontSize: 17,
    lineHeight: 26,
    color: "#4d4337",
    marginBottom: 28,
  },
  card: {
    backgroundColor: "#fffaf2",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e8dcc8",
    gap: 14,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1f1a14",
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  stepIndex: {
    width: 24,
    height: 24,
    borderRadius: 12,
    textAlign: "center",
    lineHeight: 24,
    fontSize: 14,
    fontWeight: "700",
    overflow: "hidden",
    backgroundColor: "#d9923b",
    color: "#fffaf2",
  },
  stepText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: "#4d4337",
  },
});
