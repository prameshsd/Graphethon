import { useRouter, useLocalSearchParams } from 'expo-router';
import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet,
  ScrollView, StatusBar, TouchableOpacity
} from 'react-native';

const SCAM_SCRIPT = [
  {
    time: 2000,
    text: "Namaste. Main Inspector Sharma bol raha hoon, CBI Cyber Crime Division se.",
    stage: 'AUTHORITY',
    stageLabel: 'Authority Claim Detected',
  },
  {
    time: 5500,
    text: "Aapke Aadhaar number pe ek suspicious bank account register hua hai jo money laundering mein use ho raha hai.",
    stage: 'FEAR',
    stageLabel: 'Fear Induction Detected',
  },
  {
    time: 9500,
    text: "Aapko abhi turant identity verify karni hogi. Sirf 10 minute hain aapke paas.",
    stage: 'URGENCY',
    stageLabel: 'Urgency Detected',
  },
  {
    time: 13500,
    text: "Yeh confidential investigation hai. Kisi ko mat batana — family ko bhi nahi.",
    stage: 'ISOLATION',
    stageLabel: 'Isolation Command Detected',
  },
];

const STAGE_COLORS: any = {
  AUTHORITY: '#E63946',
  FEAR: '#C0392B',
  URGENCY: '#F4845F',
  ISOLATION: '#7C3AED',
};

export default function CallScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // safe=true means user pressed "I'm Safe" — call continues
  const isSafeMode = params.safe === 'true';

  const [callStarted, setCallStarted] = useState(isSafeMode);
  const [lines, setLines] = useState<any[]>(
    isSafeMode ? SCAM_SCRIPT : []
  );
  const [detectedStages, setDetectedStages] = useState<string[]>(
    isSafeMode ? SCAM_SCRIPT.map(s => s.stage) : []
  );
  const [confidence, setConfidence] = useState(isSafeMode ? 100 : 0);
  const [timers, setTimers] = useState<any[]>([]);

  const startCall = () => {
    setCallStarted(true);
    const newTimers: any[] = [];

    SCAM_SCRIPT.forEach((item) => {
      const t = setTimeout(() => {
        setLines(prev => [...prev, item]);
        setDetectedStages(prev => [...prev, item.stage]);
        setConfidence(prev => Math.min(prev + 25, 100));
      }, item.time);
      newTimers.push(t);
    });

    const alertTimer = setTimeout(() => {
      router.replace('/screens/alert');
    }, 15500);
    newTimers.push(alertTimer);

    setTimers(newTimers);
  };

  const cutCall = () => {
    timers.forEach(clearTimeout);
    router.replace('/screens/call');
  };

  const allStages = ['AUTHORITY', 'FEAR', 'URGENCY', 'ISOLATION'];

  // ── Waiting / incoming call screen ───────────────────────────────────────
  if (!callStarted) {
    return (
      <View style={styles.waitingContainer}>
        <StatusBar barStyle="light-content" />

        <Text style={styles.waitingIcon}>📱</Text>
        <Text style={styles.waitingTitle}>Incoming Call</Text>
        <Text style={styles.waitingNumber}>+91 98XXXXXXXX</Text>
        <Text style={styles.waitingUnknown}>Unknown Number</Text>

        <Text style={styles.waitingNote}>
          FraudShield will analyse this call{'\n'}
          in real time as it plays
        </Text>

        <TouchableOpacity style={styles.answerBtn} onPress={startCall}>
          <Text style={styles.answerBtnText}>📞  Answer & Analyse</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.declineBtn}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.declineBtnText}>📵  Decline</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ── Active call — analysis screen ─────────────────────────────────────────
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.callHeader}>
        <Text style={styles.callIcon}>📞</Text>
        <Text style={styles.callTitle}>
          {isSafeMode ? 'Call In Progress — Monitoring' : 'Call In Progress'}
        </Text>
        <Text style={styles.callNumber}>+91 98XXXXXXXX</Text>
        <Text style={[
          styles.callSub,
          isSafeMode && { color: '#2DC653' }
        ]}>
          {isSafeMode
            ? 'You marked this safe — FraudShield still watching'
            : 'FraudShield Analysing...'}
        </Text>
      </View>

      {/* Safe mode banner */}
      {isSafeMode && (
        <View style={styles.safeBanner}>
          <Text style={styles.safeBannerText}>
            ✅ You marked this call as safe. The call is continuing.{'\n'}
            FraudShield is still monitoring. Exit anytime below.
          </Text>
        </View>
      )}

      <View style={styles.stagesContainer}>
        <Text style={styles.stagesTitle}>Manipulation Stages Detected:</Text>
        <View style={styles.stagesRow}>
          {allStages.map(stage => {
            const detected = detectedStages.includes(stage);
            return (
              <View
                key={stage}
                style={[
                  styles.stageBadge,
                  detected && {
                    backgroundColor: STAGE_COLORS[stage],
                    borderColor: STAGE_COLORS[stage],
                  }
                ]}
              >
                <Text style={[
                  styles.stageBadgeText,
                  detected && { color: '#FFFFFF' }
                ]}>
                  {detected ? '✓ ' : ''}{stage}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.confidenceContainer}>
        <View style={styles.confidenceRow}>
          <Text style={styles.confidenceLabel}>Scam Confidence Score</Text>
          <Text style={styles.confidenceValue}>{confidence}%</Text>
        </View>
        <View style={styles.barBg}>
          <View style={[
            styles.barFill,
            { width: `${confidence}%` as any },
            confidence >= 75 && { backgroundColor: '#E63946' },
          ]} />
        </View>
        <Text style={styles.confidenceNote}>
          {isSafeMode
            ? 'All 4 stages were detected — exercise caution'
            : 'Alert fires at 75% — 3 or more stages detected'}
        </Text>
      </View>

      <ScrollView style={styles.transcript}>
        <Text style={styles.transcriptTitle}>Call Transcript:</Text>
        {lines.length === 0 && (
          <Text style={styles.waiting}>
            Listening... analysing speech patterns...
          </Text>
        )}
        {lines.map((line, index) => (
          <View key={index} style={styles.transcriptLine}>
            <Text style={styles.transcriptText}>
              <Text style={{ color: '#888888' }}>Caller: </Text>
              "{line.text}"
            </Text>
            <View style={[
              styles.badge,
              { backgroundColor: STAGE_COLORS[line.stage] }
            ]}>
              <Text style={styles.badgeText}>⚠ {line.stageLabel}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.cutBtn} onPress={cutCall}>
        <Text style={styles.cutBtnText}>📵  End Call — New Round</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  waitingContainer: {
    flex: 1,
    backgroundColor: '#0D0D1A',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  waitingIcon: { fontSize: 64, marginBottom: 12 },
  waitingTitle: {
    fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 6,
  },
  waitingNumber: { fontSize: 20, color: '#F0F0F0', marginBottom: 4 },
  waitingUnknown: { fontSize: 13, color: '#888888', marginBottom: 24 },
  waitingNote: {
    fontSize: 13,
    color: '#555577',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
    fontStyle: 'italic',
  },
  answerBtn: {
    backgroundColor: '#2DC653',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 50,
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  answerBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  declineBtn: {
    backgroundColor: '#E63946',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 50,
    width: '100%',
    alignItems: 'center',
  },
  declineBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  container: { flex: 1, backgroundColor: '#0D0D1A', padding: 16 },
  callHeader: {
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1A1A35',
    marginBottom: 12,
  },
  callIcon: { fontSize: 32, marginBottom: 4 },
  callTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF' },
  callNumber: { fontSize: 14, color: '#888888', marginTop: 2 },
  callSub: {
    fontSize: 12, color: '#E63946', fontStyle: 'italic', marginTop: 4,
  },
  safeBanner: {
    backgroundColor: '#0A2A0A',
    borderWidth: 1,
    borderColor: '#2DC653',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  safeBannerText: {
    fontSize: 12, color: '#2DC653', textAlign: 'center', lineHeight: 18,
  },
  stagesContainer: { marginBottom: 12 },
  stagesTitle: { fontSize: 12, color: '#888888', marginBottom: 6 },
  stagesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  stageBadge: {
    borderWidth: 1,
    borderColor: '#333355',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  stageBadgeText: { fontSize: 11, color: '#555577', fontWeight: 'bold' },
  confidenceContainer: {
    backgroundColor: '#1A1A35',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  confidenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  confidenceLabel: { fontSize: 12, color: '#F0F0F0' },
  confidenceValue: { fontSize: 12, fontWeight: 'bold', color: '#E63946' },
  barBg: {
    height: 8, backgroundColor: '#0D0D1A', borderRadius: 4, overflow: 'hidden',
  },
  barFill: { height: 8, backgroundColor: '#F4845F', borderRadius: 4 },
  confidenceNote: {
    fontSize: 10, color: '#888888', marginTop: 4, fontStyle: 'italic',
  },
  transcript: { flex: 1 },
  transcriptTitle: { fontSize: 12, color: '#888888', marginBottom: 8 },
  waiting: { color: '#555577', fontStyle: 'italic', fontSize: 13 },
  transcriptLine: {
    backgroundColor: '#1A1A35',
    borderRadius: 6,
    padding: 10,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#E63946',
  },
  transcriptText: {
    color: '#F0F0F0', fontSize: 13, lineHeight: 18, marginBottom: 6,
  },
  badge: {
    borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start',
  },
  badgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: 'bold' },
  cutBtn: {
    backgroundColor: '#E63946',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  cutBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
});