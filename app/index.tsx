import React, { useEffect, useCallback } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { getSession } from '@/lib/session';
import { theme } from '@/lib/theme';

export default function Index() {
  const router = useRouter();

  const checkSession = useCallback(async () => {
    try {
      const session = await getSession();

      if (session) {
        // User has an existing session, go to message board
        router.replace('/message-board');
      } else {
        // No session, go to welcome screen
        router.replace('/welcome');
      }
    } catch (error) {
      console.error('Error checking session:', error);
      // On error, default to welcome screen
      router.replace('/welcome');
    }
  }, [router]);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  // Show loading screen while checking session
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
});
