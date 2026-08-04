import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: 'Student Portal Application' }}
      />

      <Stack.Screen
        name="about"
        options={{ title: 'About' }}
      />

      <Stack.Screen
        name="contact"
        options={{ title: 'Contact' }}
      />

      <Stack.Screen
        name="profile"
        options={{ title: 'Profile' }}
      />
    </Stack>
  );
}