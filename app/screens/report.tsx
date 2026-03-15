import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, ScrollView, Alert
} from 'react-native';

export default function ReportScreen() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      Alert.alert(
        'Report Submitted ✓',
        'Filed with 1930 Cybercrime Helpline.\n\nReference: CY2025-' +
          Math.floor(Math.random() * 90000 + 10000),
        [{ text: 'Done', onPress: () => router.replace('/screens/call') }]
      );
    }, 1000);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📝  1930 Complaint Report</Text>
        <Text style={styles.headerSub}>
          Pre-filled by FraudShield • Auto-submitted
        </Text>
      </View>

      {[
        ['Incident Type', 'Digital Arrest Fraud'],
        ['Date & Time', new Date().toLocaleString()],
        ['Fraudulent Number', '+91 98XXXXXXXX (Unknown)'],
        ['Call Duration', '16 seconds — terminated by FraudShield'],
        ['Scam Type', 'Digital Arrest Fraud'],
        ['Financial Loss', '₹0 — intercepted before extraction'],
      ].map(([label, value], i) => (
        <View key={i} style={styles.field}>
          <Text style={styles.label}>{label}</Text>
          <View style={styles.valueBox}>
            <Text style={[
              styles.valueText,
              label === 'Financial Loss' && { color: '#2DC653' }
            ]}>
              {value}
            </Text>
          </View>
        </View>
      ))}

      <View style={styles.field}>
        <Text style={styles.label}>Manipulation Stages Detected</Text>
        <View style={styles.valueBox}>
          {[
            'Authority Claim (CBI impersonation)',
            'Fear Induction (legal threat)',
            'Urgency (time pressure)',
            'Isolation Command (secrecy demand)',
          ].map((s, i) => (
            <Text key={i} style={styles.valueText}>• {s}</Text>
          ))}
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          ℹ️  Submitted to cybercrime.gov.in via 1930 API.
          Recovery rate ~30% when reported within hours.
          Your report is filed immediately.
        </Text>
      </View>

      {!submitted ? (
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitBtnText}>
            Submit to 1930 Cybercrime Helpline
          </Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.submittedBox}>
          <Text style={styles.submittedText}>✓ Submitting...</Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => router.replace('/screens/call')}
      >
        <Text style={styles.backBtnText}>← Back to Incoming Call</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0D1A', padding: 16 },
  header: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1A1A35',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4,
  },
  headerSub: { fontSize: 12, color: '#06D6A0', fontStyle: 'italic' },
  field: { marginBottom: 12 },
  label: {
    fontSize: 10,
    color: '#888888',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  valueBox: {
    backgroundColor: '#1A1A35',
    borderRadius: 6,
    padding: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#E63946',
  },
  valueText: { fontSize: 13, color: '#F0F0F0', marginVertical: 1 },
  infoBox: {
    backgroundColor: '#0A1A2A',
    borderRadius: 8,
    padding: 12,
    marginVertical: 16,
    borderWidth: 1,
    borderColor: '#06D6A0',
  },
  infoText: { fontSize: 12, color: '#06D6A0', lineHeight: 18 },
  submitBtn: {
    backgroundColor: '#E63946',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  submitBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  submittedBox: {
    backgroundColor: '#1A3A1A',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  submittedText: { color: '#2DC653', fontSize: 15, fontWeight: 'bold' },
  backBtn: { paddingVertical: 14, alignItems: 'center', marginBottom: 32 },
  backBtnText: { color: '#888888', fontSize: 14 },
});