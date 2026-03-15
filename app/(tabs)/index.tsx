import { useRouter } from 'expo-router';
import {
  View, Text, TouchableOpacity,
  StyleSheet, StatusBar, ScrollView
} from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.shield}>🛡️</Text>
      <Text style={styles.title}>FraudShield</Text>
      <Text style={styles.subtitle}>
        India's First Real-Time{'\n'}Scam Interception System
      </Text>

      <View style={styles.statBox}>
        <Text style={styles.statNumber}>₹22,845 Cr</Text>
        <Text style={styles.statLabel}>stolen from Indians in 2024</Text>
        <Text style={styles.statSource}>MHA — Lok Sabha 2025</Text>
      </View>

      <View style={styles.statBox}>
        <Text style={styles.statNumber}>22.68 Lakh+</Text>
        <Text style={styles.statLabel}>cybercrime cases reported in 2024</Text>
        <Text style={styles.statSource}>NCRP / I4C 2024</Text>
      </View>

      <View style={styles.statBox}>
        <Text style={styles.statNumber}>7,000/day</Text>
        <Text style={styles.statLabel}>complaints filed daily</Text>
        <Text style={styles.statSource}>I4C India</Text>
      </View>

      <Text style={styles.tagline}>
        "Every tool fights fraud after.{'\n'}FraudShield fights it during."
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/screens/call')}
      >
        <Text style={styles.buttonText}>▶  START DEMO CALL</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Track 3 — Digital Infrastructure & Security{'\n'}
        SDG 9 & SDG 16 — Graph-e-Thon 3.0
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#0D0D1A',
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  shield: { fontSize: 64, marginBottom: 8 },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#E63946',
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 28,
  },
  statBox: {
    backgroundColor: '#1A1A35',
    borderWidth: 1,
    borderColor: '#E63946',
    borderRadius: 8,
    padding: 12,
    width: '100%',
    marginBottom: 10,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#E63946',
  },
  statLabel: {
    fontSize: 12,
    color: '#F0F0F0',
    marginTop: 2,
  },
  statSource: {
    fontSize: 10,
    color: '#888888',
    fontStyle: 'italic',
    marginTop: 2,
  },
  tagline: {
    fontSize: 13,
    color: '#F4845F',
    fontStyle: 'italic',
    textAlign: 'center',
    marginVertical: 20,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#E63946',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    fontSize: 10,
    color: '#333355',
    textAlign: 'center',
    lineHeight: 16,
  },
});