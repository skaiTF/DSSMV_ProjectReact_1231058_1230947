import { useEffect } from 'react';
import { Stack } from 'expo-router/stack';
import { checkStatus } from '@/api/exerciseDB';

export default function Layout() {
  useEffect(() => {
    async function fetchStatus() {
      try {
        const status = await checkStatus();
        console.log('API Status:', status);
      } catch (error) {
        console.error('Failed to check API status:', error);
      }
    }

    fetchStatus();
  }, []);

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
