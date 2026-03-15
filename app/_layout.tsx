import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="screens/call" />
      <Stack.Screen name="screens/alert" />
      <Stack.Screen name="screens/report" />
    </Stack>
  );
}