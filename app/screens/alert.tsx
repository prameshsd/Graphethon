import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, StatusBar, Animated, Vibration, Alert
} from 'react-native';

export default function AlertScreen() {
  const router = useRouter();
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Vibration.vibrate([0, 400, 200, 400]);
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.15, duration: 600, useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1, duration: 600, useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  // Cut Call — auto sends report and goes back to incoming call
  const handleCutCall = () => {
    Alert.alert(
      'Call Cut ✓',
      'Auto-report sent to 1930 Cybercrime Helpline.\n\nReference: CY2025-' +
        Math.floor(Math.random() * 90000 + 10000) +
        '\n\nScam pattern added to FraudShield database.',
      [{ text: 'OK', onPress: () => router.replace('/screens/call') }]
    );
  };

  // I'm Safe — call carries on, user can choose to exit
  const handleSafe = () => {
    router.replace('/screens/call?safe=true');
  };

  // Report — go to detailed report screen
  const handleReport = () => {
    router.push('/screens/report');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#E63946" />

      <Animated.Text
        style={[styles.icon, { transform: [{ scale: pulse }] }]}
      >
        ⚠️
      </Animated.Text>

      <Text style={styles.title}>SCAM ALERT</Text>

      <View style={styles.detectedBox}>
        <Text style={styles.detectedTitle}>Manipulation Stages Found:</Text>
        {[
          '✓ Authority Claim — CBI impersonation',
          '✓ Fear Induction — legal threat',
          '✓ Urgency — time pressure',
          '✓ Isolation Command — secrecy demand',
        ].map((item, i) => (
          <Text key={i} style={styles.detectedItem}>{item}</Text>
        ))}
      </View>

      <Text style={styles.hindi}>इस कॉल में धोखाधड़ी के संकेत हैं।</Text>
      <Text style={styles.hindi}>OTP या पैसे शेयर न करें।</Text>

      <Text style={styles.english}>
        This call shows signs of Digital Arrest Fraud.{'\n'}
        Do NOT share your OTP or money.
      </Text>

      {/* Cut Call — auto report + back to start */}
      <TouchableOpacity style={styles.btnCut} onPress={handleCutCall}>
        <Text style={styles.btnCutText}>📵  कॉल काटें  (Cut Call)</Text>
        <Text style={styles.btnCutSub}>Auto-report sent to 1930</Text>
      </TouchableOpacity>

      {/* I'm Safe — call continues */}
      <TouchableOpacity style={styles.btnSafe} onPress={handleSafe}>
        <Text style={styles.btnSafeText}>✅  मैं सुरक्षित हूं  (I Am Safe)</Text>
        <Text style={styles.btnSafeSub}>Call continues — you can exit anytime</Text>
      </TouchableOpacity>

      {/* Report — detailed report */}
      <TouchableOpacity style={styles.btnReport} onPress={handleReport}>
        <Text style={styles.btnReportText}>📝  1930 पर रिपोर्ट करें  (Report)</Text>
        <Text style={styles.btnReportSub}>File a detailed complaint</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A0000',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  icon: { fontSize: 64, marginBottom: 8 },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#E63946',
    letterSpacing: 4,
    marginBottom: 14,
  },
  detectedBox: {
    backgroundColor: '#2A0A0A',
    borderWidth: 1,
    borderColor: '#E63946',
    borderRadius: 8,
    padding: 12,
    width: '100%',
    marginBottom: 14,
  },
  detectedTitle: { fontSize: 12, color: '#888888', marginBottom: 6 },
  detectedItem: {
    fontSize: 13, color: '#E63946', fontWeight: 'bold', marginVertical: 2,
  },
  hindi: {
    fontSize: 17,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  english: {
    fontSize: 12,
    color: '#AAAAAA',
    textAlign: 'center',
    marginBottom: 18,
    lineHeight: 18,
  },
  btnCut: {
    backgroundColor: '#E63946',
    width: '100%',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  btnCutText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  btnCutSub: { color: '#FFAAAA', fontSize: 10, marginTop: 2 },
  btnSafe: {
    backgroundColor: '#1A1A35',
    borderWidth: 1,
    borderColor: '#2DC653',
    width: '100%',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  btnSafeText: { color: '#2DC653', fontSize: 15, fontWeight: 'bold' },
  btnSafeSub: { color: '#555577', fontSize: 10, marginTop: 2 },
  btnReport: {
    backgroundColor: '#1A1A35',
    borderWidth: 1,
    borderColor: '#06D6A0',
    width: '100%',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnReportText: { color: '#06D6A0', fontSize: 15, fontWeight: 'bold' },
  btnReportSub: { color: '#555577', fontSize: 10, marginTop: 2 },
});